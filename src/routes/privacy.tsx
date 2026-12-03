import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, ArrowLeft, Mail, MapPin, Lock, FileText, CheckCircle2 } from "lucide-react";
import { SITE_INFO } from "@/lib/site-info";
import { openConsentSettings } from "@/lib/cookie-consent";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      {
        title: "Informativa sulla Privacy & Cookie Policy | MS Dance Factory Rho",
      },
      {
        name: "description",
        content:
          "Informativa sul trattamento dei dati personali e utilizzo dei cookie per il sito MS Dance Factory ai sensi del Regolamento UE 2016/679 (GDPR) e della legge italiana.",
      },
      {
        property: "og:title",
        content: "Privacy & Cookie Policy | MS Dance Factory Rho",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.msdancefactory.it/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://www.msdancefactory.it/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const lastUpdated = "3 dicembre 2026";

  return (
    <div className="py-28 sm:py-32">
      <div className="mx-auto max-w-4xl px-5">
        {/* Breadcrumb / Back button */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Torna alla Home
          </Link>
        </div>

        {/* Header */}
        <div className="border-b border-border/80 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary uppercase tracking-widest">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Compliance Legale & GDPR
          </div>
          <h1 className="display-title neon-text mt-4 text-4xl sm:text-5xl md:text-6xl tracking-tight">
            INFORMATIVA SULLA PRIVACY & COOKIE POLICY
          </h1>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            In questa pagina ti spieghiamo come tuteliamo i tuoi dati personali, quali informazioni
            raccogliamo tramite i nostri form e come esercitare i tuoi diritti in conformità al{" "}
            <strong>Regolamento UE 2016/679 (GDPR)</strong> e al <strong>D.Lgs. 196/2003</strong>{" "}
            (Codice Privacy italiano novellato dal D.Lgs. 101/2018).
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Ultimo aggiornamento: <strong>{lastUpdated}</strong>
          </p>
        </div>

        {/* Content Sections */}
        <div className="mt-12 space-y-12 text-sm leading-relaxed text-foreground/90">
          {/* 1. Titolare del Trattamento */}
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                1
              </span>
              Titolare del Trattamento dei Dati
            </h2>
            <div className="rounded-xl border border-border/80 bg-card/60 p-6 space-y-3">
              <p>
                Il Titolare del trattamento dei dati personali raccolti tramite questo sito web è:
              </p>
              <div className="grid gap-2 sm:grid-cols-2 pt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2 text-foreground">
                  <span className="font-semibold text-primary">Ente / Ditta:</span>
                  <span>{SITE_INFO.name}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground">
                  <span className="font-semibold text-primary">Partita IVA / C.F.:</span>
                  <span className="font-mono">{SITE_INFO.taxId}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground sm:col-span-2">
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>Sede: {SITE_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2 text-foreground sm:col-span-2">
                  <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span>Email di contatto privacy: </span>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="text-primary hover:underline font-mono"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Dati Raccolti */}
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                2
              </span>
              Quali Dati Raccogliamo
            </h2>
            <p>
              Raccogliamo unicamente i dati necessari a gestire le tue richieste informative o di
              ammissione all'Accademia:
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border/70 bg-card p-5 space-y-2">
                <h3 className="font-bold text-primary text-sm uppercase tracking-wider flex items-center gap-2">
                  <FileText className="h-4 w-4" /> Modulo Informazioni Corsi
                </h3>
                <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                  <li>Nome e Cognome</li>
                  <li>Indirizzo Email</li>
                  <li>Numero di Telefono (facoltativo)</li>
                  <li>Testo del messaggio inviato</li>
                </ul>
              </div>

              <div className="rounded-xl border border-border/70 bg-card p-5 space-y-2">
                <h3 className="font-bold text-primary text-sm uppercase tracking-wider flex items-center gap-2">
                  <FileText className="h-4 w-4" /> Modulo Casting Academy
                </h3>
                <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                  <li>Nome e Cognome del candidato</li>
                  <li>Indirizzo Email e Cellulare / WhatsApp</li>
                  <li>Background artistico ed esperienze pregresse</li>
                  <li>Recapito genitore/tutore se il candidato è minorenne</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              Il conferimento di nome, email e messaggio nel modulo informazioni è necessario per
              gestire la richiesta; senza questi dati non è possibile inviarla tramite il modulo. Il
              numero di telefono è facoltativo e la sua omissione non impedisce la risposta via
              email. Non inserire dati sanitari o altre categorie particolari di dati nel messaggio.
            </p>
          </section>

          {/* 3. Finalità e Base Giuridica */}
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                3
              </span>
              Finalità e Base Giuridica del Trattamento
            </h2>
            <p>I tuoi dati personali sono trattati per le seguenti finalità legittime:</p>
            <div className="space-y-3">
              <div className="rounded-xl border border-border/60 bg-card/40 p-4">
                <p className="font-semibold text-foreground">
                  A. Risposta a richieste e prenotazione prove gratuite (Art. 6.1.b GDPR)
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Trattamento necessario all'esecuzione di misure precontrattuali adottate su
                  richiesta dell'interessato. Non richiede un consenso separato in quanto
                  finalizzato unicamente a ricontattarti per fornirti i chiarimenti richiesti.
                </p>
              </div>

              <div className="rounded-xl border border-border/60 bg-card/40 p-4">
                <p className="font-semibold text-foreground">
                  B. Gestione del casting e audizioni per MSDF Academy (Art. 6.1.b GDPR)
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  I dati inviati per la candidatura casting vengono utilizzati dalla Direzione
                  Artistica per fissare l'orario di audizione, inviare il bando ufficiale e
                  verificare i requisiti di ammissione.
                </p>
              </div>

              <div className="rounded-xl border border-border/60 bg-card/40 p-4">
                <p className="font-semibold text-foreground">
                  C. Sicurezza del sito e prevenzione abusi/spam (Art. 6.1.f GDPR)
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Legittimo interesse del titolare a garantire l'integrità dei sistemi informatici,
                  proteggendo i server e i form da attacchi bot, flooding e messaggi fraudolenti.
                </p>
              </div>
            </div>
          </section>

          {/* 4. Tutela dei Minori */}
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                4
              </span>
              Tutela dei Minori
            </h2>
            <p>
              MS Dance Factory accoglie allievi di tutte le età. Qualora la richiesta o la
              candidatura al casting riguardi un soggetto di{" "}
              <strong>età inferiore a 18 anni</strong> (e in particolare sotto i 14 anni ai sensi
              dell'art. 2-quinquies del D.Lgs. 196/2003), l'invio della richiesta deve essere
              effettuato o espressamente autorizzato dall'esercente la responsabilità genitoriale o
              tutore legale.
            </p>
          </section>

          {/* 5. Conservazione dei Dati */}
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                5
              </span>
              Tempi di Conservazione
            </h2>
            <p>
              I dati personali vengono conservati per il tempo strettamente necessario al
              conseguimento delle finalità per cui sono stati raccolti:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-xs text-muted-foreground">
              <li>
                <strong>Richieste informative generali:</strong> conservati per un massimo di 12
                mesi dalla ricezione, dopodiché cancellati se non segue alcuna iscrizione.
              </li>
              <li>
                <strong>Candidature casting Academy:</strong> conservati per l'intera durata della
                sessione audizioni dell'anno accademico in corso (massimo 12 mesi).
              </li>
              <li>
                I dati dei moduli non sono venduti né usati dalla scuola per profilazione
                pubblicitaria. Il loro invio coinvolge i fornitori descritti nella sezione 8.
              </li>
            </ul>
          </section>

          {/* 6. Cookie Policy e Tracciamento */}
          <section id="cookie-policy" className="scroll-mt-24 space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                6
              </span>
              Cookie Policy e Tecnologie di Tracciamento
            </h2>
            <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3">
              <div className="flex items-center gap-2 text-foreground font-semibold">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span>Strumenti tecnici e servizi esterni facoltativi</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Il sito utilizza strumenti tecnici per funzionare. La mappa Google Maps e le
                anteprime YouTube sono servizi facoltativi: non vengono caricati prima del tuo
                consenso, che puoi prestare separatamente per ciascun servizio. Non installiamo
                strumenti di analytics o circuiti pubblicitari della scuola.
              </p>
              <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                <li>
                  <strong>Preferenze di consenso:</strong> la chiave tecnica di localStorage
                  “msdf-cookie-consent”, sul dominio del sito, memorizza le tue scelte per Google
                  Maps e YouTube, la versione dell'informativa, la data della scelta e la scadenza
                  dopo sei mesi. Vale sia per l'accettazione sia per il rifiuto. Non è inviata a
                  Google né usata per pubblicità. Se lo storage non è disponibile, la scelta vale
                  solo nella pagina aperta; non possiamo ricordarla alla visita successiva.
                </li>
                <li>
                  <strong>Memoria di sessione tecnica:</strong> il router usa sessionStorage (chiave
                  “tsr-scroll-restoration-v1_3”) per ripristinare la posizione di scorrimento
                  durante la navigazione. Non viene usata per pubblicità o profilazione.
                </li>
                <li>
                  <strong>Font tipografici auto-ospitati:</strong> i caratteri (Google Fonts) sono
                  caricati dal nostro sito, senza richieste del tuo browser ai server di Google
                  Fonts.
                </li>
                <li>
                  <strong>Google Maps (facoltativo):</strong> dopo il consenso il tuo browser carica
                  la mappa interattiva da maps.google.com e dalle risorse Google collegate. Il
                  servizio riceve l'indirizzo IP e dati del browser/dispositivo e può leggere o
                  scrivere cookie e altri identificatori per erogare e proteggere il servizio,
                  personalizzarlo e per finalità pubblicitarie secondo le impostazioni Google.
                </li>
                <li>
                  <strong>YouTube (facoltativo):</strong> dopo il relativo consenso le miniature
                  sono scaricate direttamente da i.ytimg.com (Google/YouTube), comunicando IP e dati
                  tecnici al fornitore e consentendo l'eventuale uso di cookie o identificatori
                  secondo le sue politiche. Non incorporiamo un lettore video. L'elenco pubblico dei
                  video viene recuperato dal nostro server, senza inoltrare IP o cookie del
                  visitatore.
                </li>
                <li>
                  <strong>Fornitori e trasferimenti:</strong> Google Ireland Limited e Google LLC
                  possono trattare i dati dei servizi autorizzati anche fuori dallo Spazio Economico
                  Europeo, inclusi gli Stati Uniti. Informazioni su cookie, finalità, durata,
                  soggetti coinvolti e garanzie di trasferimento sono disponibili nelle{" "}
                  <a
                    href="https://policies.google.com/technologies/cookies?hl=it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline"
                  >
                    norme sui cookie di Google
                  </a>
                  , nell'{" "}
                  <a
                    href="https://policies.google.com/privacy?hl=it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline"
                  >
                    informativa Google
                  </a>{" "}
                  e nelle{" "}
                  <a
                    href="https://policies.google.com/privacy/frameworks?hl=it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline"
                  >
                    informazioni sui trasferimenti
                  </a>
                  . I cookie del fornitore e la loro durata possono variare in base al servizio,
                  all'account e alle impostazioni del browser.
                </li>
                <li>
                  <strong>Collegamenti esterni:</strong> puoi aprire Google Maps, YouTube e
                  Instagram tramite i rispettivi link anche senza autorizzare i contenuti qui. Solo
                  selezionando quei link navighi sul servizio esterno, soggetto alla propria
                  informativa privacy e cookie.
                </li>
              </ul>
              <p className="text-xs text-muted-foreground italic pt-2">
                Ai sensi delle{" "}
                <em>
                  Linee guida cookie e altri strumenti di tracciamento del Garante Privacy del 10
                  giugno 2021
                </em>
                , gli strumenti tecnici non richiedono consenso. Per i servizi facoltativi usiamo
                invece un banner con “Accetta tutti”, “Rifiuta tutti” e “Personalizza”, senza
                opzioni facoltative preselezionate. La X del banner equivale al rifiuto. Scorrere o
                continuare a navigare non costituisce consenso. La scelta non viene richiesta di
                nuovo prima di sei mesi, salvo modifiche sostanziali o impossibilità di leggerla (ad
                esempio dopo la cancellazione dello storage).
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Puoi modificare o revocare il consenso in ogni momento dalle preferenze qui sotto o
                nel footer. Le modifiche salvate rimuovono subito mappa e/o miniature non più
                autorizzate e impediscono nuovi caricamenti dal sito. La revoca non pregiudica la
                liceità dei trattamenti precedenti e non cancella i cookie già impostati da terze
                parti, che puoi eliminare dalle impostazioni del browser o gestire tramite Google.
                Rifiutare non impedisce di consultare il sito o contattare la scuola.
              </p>
              <button
                type="button"
                onClick={openConsentSettings}
                className="min-h-11 rounded-full border border-border bg-secondary px-5 py-3 text-sm font-semibold text-foreground hover:bg-accent cursor-pointer"
              >
                Modifica o revoca il consenso
              </button>
            </div>
          </section>

          {/* 7. Diritti dell'Interessato */}
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                7
              </span>
              I Tuoi Diritti (Artt. 15-22 GDPR)
            </h2>
            <p>
              In ogni momento puoi esercitare i diritti previsti dal Regolamento Europeo GDPR nei
              confronti del Titolare del Trattamento:
            </p>
            <div className="grid gap-3 sm:grid-cols-2 text-xs">
              <div className="rounded-lg border border-border bg-card p-3">
                <strong className="text-foreground">Diritto di Accesso (Art. 15):</strong> Chiedere
                conferma che sia o meno in corso un trattamento di dati che ti riguardano.
              </div>
              <div className="rounded-lg border border-border bg-card p-3">
                <strong className="text-foreground">Diritto di Rettifica (Art. 16):</strong>{" "}
                Chiedere la correzione di dati inesatti o l'integrazione di quelli incompleti.
              </div>
              <div className="rounded-lg border border-border bg-card p-3">
                <strong className="text-foreground">Diritto alla Cancellazione (Art. 17):</strong>{" "}
                Richiedere l'oblio e la cancellazione definitiva dei tuoi dati personali dai nostri
                archivi.
              </div>
              <div className="rounded-lg border border-border bg-card p-3">
                <strong className="text-foreground">Diritto di Opposizione (Art. 21):</strong>{" "}
                Opporti in qualsiasi momento per motivi legittimi al trattamento dei tuoi dati.
              </div>
            </div>
            <div className="rounded-xl border border-border/80 bg-card p-5 mt-4 space-y-2">
              <p className="font-semibold text-foreground text-xs uppercase tracking-wider flex items-center gap-2">
                <Lock className="h-4 w-4 text-primary" /> Come esercitare i tuoi diritti
              </p>
              <p className="text-xs text-muted-foreground">
                Per esercitare qualsiasi diritto, è sufficiente inviare un'email a{" "}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-primary hover:underline font-mono"
                >
                  {SITE_INFO.email}
                </a>{" "}
                con oggetto <em>"Richiesta Esercizio Diritti Privacy - [Nome Cognome]"</em>. Il
                Titolare risponderà entro 30 giorni come previsto dalla legge.
              </p>
              <p className="text-xs text-muted-foreground">
                Hai inoltre sempre il diritto di proporre reclamo all'Autorità Garante per la
                Protezione dei Dati Personali (
                <a
                  href="https://www.garanteprivacy.it"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-foreground"
                >
                  www.garanteprivacy.it
                </a>
                ).
              </p>
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="display-title text-2xl sm:text-3xl text-foreground">
              8. Fornitori e invio delle richieste
            </h2>
            <p>
              Per inviare alla segreteria le richieste dei moduli utilizziamo Resend, fornitore del
              servizio di invio email. I dati inseriti nel modulo sono trasmessi dal nostro server
              al servizio solo al momento dell'invio. Il servizio non è caricato nel tuo browser e
              non viene utilizzato per tracciare la navigazione.
            </p>
            <p>
              Le richieste sono recapitate alla casella email della scuola. I fornitori dei servizi
              di hosting e di posta possono inoltre trattare i dati tecnici necessari all'erogazione
              e alla sicurezza dei servizi. Per informazioni sui fornitori e sulle garanzie
              applicabili a eventuali trasferimenti fuori dallo Spazio Economico Europeo, puoi
              contattare il Titolare all'indirizzo indicato sopra.
            </p>
          </section>
        </div>

        {/* Footer Back */}
        <div className="mt-16 border-t border-border/80 pt-8 text-center">
          <Link
            to="/"
            className="neon-glow inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-xs font-bold tracking-widest text-primary-foreground uppercase transition-transform hover:scale-105"
          >
            <ArrowLeft className="h-4 w-4" />
            Torna alla Home
          </Link>
        </div>
      </div>
    </div>
  );
}
