import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { useCookieConsent } from "@/hooks/use-cookie-consent";
import {
  CONSENT_SETTINGS_EVENT,
  getConsentSnapshot,
  NO_OPTIONAL_CONSENT,
  openConsentSettings,
  saveConsent,
  type ConsentPreferences,
} from "@/lib/cookie-consent";

const subscribeToHydration = () => () => {};
const buttonClass =
  "min-h-11 rounded-full border border-border bg-secondary px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent cursor-pointer";

export function CookieConsent() {
  const consent = useCookieConsent();
  const hydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState<ConsentPreferences>(NO_OPTIONAL_CONSENT);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const open = () => {
      returnFocus.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const current = getConsentSnapshot();
      setDraft(current ? { maps: current.maps, youtube: current.youtube } : NO_OPTIONAL_CONSENT);
      setSettingsOpen(true);
    };
    window.addEventListener(CONSENT_SETTINGS_EVENT, open);
    return () => window.removeEventListener(CONSENT_SETTINGS_EVENT, open);
  }, []);

  const choose = (preferences: ConsentPreferences) => {
    saveConsent(preferences);
    setSettingsOpen(false);
  };

  return (
    <>
      {hydrated && !consent && !settingsOpen && (
        <section
          aria-labelledby="cookie-banner-title"
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-h-[85dvh] max-w-4xl overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-2xl sm:inset-x-6 sm:bottom-6 sm:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <h2 id="cookie-banner-title" className="flex items-center gap-2 text-lg font-bold">
              <Cookie aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
              Cookie e contenuti esterni
            </h2>
            <button
              type="button"
              className={buttonClass}
              onClick={() => choose(NO_OPTIONAL_CONSENT)}
              aria-label="Chiudi e rifiuta i servizi facoltativi"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Usiamo strumenti tecnici per far funzionare il sito. Solo con il tuo consenso carichiamo
            la mappa Google Maps e le anteprime YouTube: Google riceverà il tuo indirizzo IP e potrà
            usare cookie o altri identificatori, anche per personalizzazione e pubblicità. Puoi
            scegliere separatamente i due servizi. Nessun analytics viene attivato.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Chiudendo con la X continui senza servizi facoltativi. Puoi cambiare o revocare la
            scelta da “Preferenze cookie” nel footer.{" "}
            <a
              href="/privacy#cookie-policy"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Privacy & Cookie Policy
            </a>
            .
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <button
              type="button"
              className={buttonClass}
              onClick={() => choose(NO_OPTIONAL_CONSENT)}
            >
              Rifiuta tutti
            </button>
            <button type="button" className={buttonClass} onClick={openConsentSettings}>
              Personalizza
            </button>
            <button
              type="button"
              className={buttonClass}
              onClick={() => choose({ maps: true, youtube: true })}
            >
              Accetta tutti
            </button>
          </div>
        </section>
      )}

      <Dialog.Root open={settingsOpen} onOpenChange={setSettingsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[70] bg-black/80" />
          <Dialog.Content
            className="fixed left-1/2 top-1/2 z-[70] max-h-[90dvh] w-[calc(100%_-_2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              if (returnFocus.current?.isConnected) returnFocus.current.focus();
              else document.getElementById("cookie-preferences")?.focus();
            }}
          >
            <Dialog.Title className="pr-12 text-xl font-bold">Preferenze cookie</Dialog.Title>
            <Dialog.Description className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I servizi facoltativi sono disattivati fino al consenso. Google Ireland Limited e
              Google LLC possono ricevere IP e dati del dispositivo e usare identificatori per
              fornire i contenuti, personalizzare i servizi e la pubblicità, con possibili
              trasferimenti fuori dallo SEE. Il sito resta utilizzabile anche rifiutando.
            </Dialog.Description>
            <Dialog.Close asChild>
              <button
                type="button"
                className="absolute right-4 top-4 rounded-full border border-border p-3 hover:bg-secondary cursor-pointer"
                aria-label="Chiudi senza salvare"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </Dialog.Close>
            <div className="mt-5 space-y-3">
              <div className="rounded-xl border border-border bg-background p-4">
                <p className="flex items-center justify-between gap-3 text-sm font-semibold">
                  <span className="flex items-center gap-2">
                    <ShieldCheck aria-hidden="true" className="h-4 w-4 text-primary" />
                    Strumenti tecnici
                  </span>
                  <span className="text-xs text-muted-foreground">Sempre attivi</span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Memorizzazione della tua scelta per sei mesi e ripristino dello scorrimento.
                  Nessun uso pubblicitario.
                </p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <label
                  className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold"
                  htmlFor="consent-maps"
                >
                  Google Maps — mappa interattiva
                  <input
                    id="consent-maps"
                    type="checkbox"
                    checked={draft.maps}
                    onChange={(event) => setDraft({ ...draft, maps: event.target.checked })}
                    aria-describedby="consent-maps-description"
                    className="h-5 w-5 shrink-0 accent-primary"
                  />
                </label>
                <p
                  id="consent-maps-description"
                  className="mt-2 text-xs leading-relaxed text-muted-foreground"
                >
                  Carica la mappa e il percorso a piedi dai server di Google. Può usare cookie e
                  identificatori per le finalità descritte sopra.
                </p>
              </div>
              <div className="rounded-xl border border-border p-4">
                <label
                  className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold"
                  htmlFor="consent-youtube"
                >
                  YouTube — anteprime video
                  <input
                    id="consent-youtube"
                    type="checkbox"
                    checked={draft.youtube}
                    onChange={(event) => setDraft({ ...draft, youtube: event.target.checked })}
                    aria-describedby="consent-youtube-description"
                    className="h-5 w-5 shrink-0 accent-primary"
                  />
                </label>
                <p
                  id="consent-youtube-description"
                  className="mt-2 text-xs leading-relaxed text-muted-foreground"
                >
                  Scarica le miniature direttamente da Google/YouTube. I video si aprono con un link
                  esterno; non viene incorporato un lettore.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              La revoca blocca nuovi caricamenti e rimuove i contenuti dalla pagina, ma non cancella
              i cookie già impostati da Google: puoi eliminarli dalle impostazioni del browser.{" "}
              <a href="/privacy#cookie-policy" className="text-foreground underline">
                Informativa completa
              </a>{" "}
              ·{" "}
              <a
                href="https://policies.google.com/privacy?hl=it"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline"
              >
                Privacy Google
              </a>{" "}
              ·{" "}
              <a
                href="https://policies.google.com/technologies/cookies?hl=it"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline"
              >
                Cookie Google
              </a>
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                className={buttonClass}
                onClick={() => choose(NO_OPTIONAL_CONSENT)}
              >
                Rifiuta tutti
              </button>
              <button
                type="button"
                className={buttonClass}
                onClick={() => choose({ maps: true, youtube: true })}
              >
                Accetta tutti
              </button>
              <button
                type="button"
                className={`${buttonClass} sm:col-span-2`}
                onClick={() => choose(draft)}
              >
                Salva preferenze
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
