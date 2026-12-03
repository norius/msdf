import { MapPin } from "lucide-react";
import { useCookieConsent } from "@/hooks/use-cookie-consent";
import { openConsentSettings } from "@/lib/cookie-consent";
import { SITE_INFO } from "@/lib/site-info";

export function GoogleMap() {
  const consent = useCookieConsent();
  // Do not render an iframe at all until explicit, valid consent is available.
  if (consent?.maps) {
    return (
      <div className="bg-secondary/30">
        <iframe
          title="Percorso a piedi da MIND Accesso OVEST a MS Dance Factory"
          src="https://maps.google.com/maps?saddr=45.522008737905146,9.08798205386315&daddr=Via+Giuseppe+di+Vittorio+2b+Rho&dirflg=w&output=embed"
          width="100%"
          height="420"
          className="w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className="grain-fade flex min-h-[420px] flex-col items-center justify-center gap-4 bg-secondary/30 p-8 text-center">
      <MapPin aria-hidden="true" className="h-10 w-10 text-primary" />
      <p className="display-title text-2xl">{SITE_INFO.address}</p>
      <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
        La mappa è disattivata finché non autorizzi Google Maps nelle preferenze cookie.
        Caricandola, Google riceve il tuo IP e può usare cookie o altri identificatori. Puoi sempre
        usare il collegamento esterno al navigatore senza attivare la mappa qui.
      </p>
      <button
        type="button"
        onClick={openConsentSettings}
        className="min-h-11 rounded-full border border-border bg-secondary px-6 py-3 text-sm font-semibold hover:bg-accent cursor-pointer"
      >
        Preferenze per Google Maps
      </button>
    </div>
  );
}
