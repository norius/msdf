export const CONSENT_STORAGE_KEY = "msdf-cookie-consent";
// Bump when purposes, providers or the consent notice change materially.
export const CONSENT_VERSION = 1;
export const CONSENT_SETTINGS_EVENT = "msdf:cookie-settings";

export interface ConsentPreferences {
  maps: boolean;
  youtube: boolean;
}

export interface ConsentRecord extends ConsentPreferences {
  version: number;
  savedAt: number;
  expiresAt: number;
}

export const NO_OPTIONAL_CONSENT: ConsentPreferences = { maps: false, youtube: false };

export function createConsentRecord(
  preferences: ConsentPreferences,
  now = Date.now(),
): ConsentRecord {
  const expiry = new Date(now);
  expiry.setUTCMonth(expiry.getUTCMonth() + 6);
  return {
    version: CONSENT_VERSION,
    savedAt: now,
    expiresAt: expiry.getTime(),
    maps: preferences.maps === true,
    youtube: preferences.youtube === true,
  };
}

export function parseConsentRecord(raw: string | null, now = Date.now()): ConsentRecord | null {
  if (!raw) return null;
  try {
    const record = JSON.parse(raw) as Partial<ConsentRecord> | null;
    if (
      !record ||
      record.version !== CONSENT_VERSION ||
      typeof record.maps !== "boolean" ||
      typeof record.youtube !== "boolean" ||
      typeof record.savedAt !== "number" ||
      !Number.isFinite(record.savedAt) ||
      record.savedAt > now ||
      typeof record.expiresAt !== "number" ||
      record.expiresAt <= now ||
      record.expiresAt !==
        createConsentRecord(record as ConsentPreferences, record.savedAt).expiresAt
    )
      return null;
    return record as ConsentRecord;
  } catch {
    return null;
  }
}

let cachedRaw: string | null | undefined;
let cachedRecord: ConsentRecord | null = null;
let memoryChoice: ConsentRecord | undefined;
const listeners = new Set<() => void>();

export function getConsentSnapshot(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  if (memoryChoice) {
    return memoryChoice.expiresAt > Date.now() ? memoryChoice : null;
  }
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    // Storage can be disabled. Never infer consent from an unreadable value.
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedRecord = parseConsentRecord(raw);
  }
  if (cachedRecord && cachedRecord.expiresAt <= Date.now()) cachedRecord = null;
  return cachedRecord;
}

export const getServerConsentSnapshot = (): null => null;

export function saveConsent(preferences: ConsentPreferences): void {
  const record = createConsentRecord(preferences);
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    memoryChoice = undefined;
    cachedRaw = undefined;
  } catch {
    // In particular, a failed write must never reactivate a previously saved grant.
    memoryChoice = record;
    try {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      /* Storage unavailable. */
    }
  }
  for (const listener of listeners) listener();
}

export function subscribeToConsent(listener: () => void): () => void {
  let timer: ReturnType<typeof setTimeout>;
  const scheduleExpiry = () => {
    clearTimeout(timer);
    const record = getConsentSnapshot();
    if (record) timer = setTimeout(refresh, Math.min(record.expiresAt - Date.now(), 2_147_483_647));
  };
  const refresh = () => {
    listener();
    scheduleExpiry();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== CONSENT_STORAGE_KEY) return;
    memoryChoice = undefined;
    cachedRaw = undefined;
    refresh();
  };
  // Reschedule expiry after same-tab choices as well as cross-tab changes.
  listeners.add(refresh);
  window.addEventListener("storage", onStorage);
  window.addEventListener("focus", refresh);
  scheduleExpiry();
  return () => {
    listeners.delete(refresh);
    clearTimeout(timer);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("focus", refresh);
  };
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(CONSENT_SETTINGS_EVENT));
}
