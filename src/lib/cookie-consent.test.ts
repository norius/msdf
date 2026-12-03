import { describe, expect, it } from "vitest";
import { CONSENT_VERSION, createConsentRecord, parseConsentRecord } from "./cookie-consent";

const now = Date.UTC(2026, 11, 3);

describe("consent record validation", () => {
  it("records explicit choices, version and a six-calendar-month expiry", () => {
    const record = createConsentRecord({ maps: true, youtube: false }, now);
    expect(record).toEqual({
      version: CONSENT_VERSION,
      savedAt: now,
      expiresAt: Date.UTC(2027, 5, 3),
      maps: true,
      youtube: false,
    });
    expect(parseConsentRecord(JSON.stringify(record), now)).toEqual(record);
  });

  it("remembers refusal for the same period as acceptance", () => {
    const denied = createConsentRecord({ maps: false, youtube: false }, now);
    expect(parseConsentRecord(JSON.stringify(denied), denied.expiresAt - 1)).toEqual(denied);
    expect(parseConsentRecord(JSON.stringify(denied), denied.expiresAt)).toBeNull();
  });

  it.each([null, "", "invalid", "null", "{}", "[]", '{"maps":true,"youtube":true}'])(
    "fails closed on missing or corrupt choices: %s",
    (raw) => {
      expect(parseConsentRecord(raw, now)).toBeNull();
    },
  );

  it.each([
    { version: CONSENT_VERSION + 1 },
    { maps: "true" },
    { youtube: 1 },
    { savedAt: now + 1 },
    { expiresAt: now - 1 },
    { expiresAt: Date.UTC(2099, 0, 1) },
  ])("rejects obsolete or malformed records: %o", (overrides) => {
    const record = createConsentRecord({ maps: true, youtube: true }, now);
    expect(parseConsentRecord(JSON.stringify({ ...record, ...overrides }), now)).toBeNull();
  });
});
