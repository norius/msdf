# Audit di Compliance Legale, GDPR e Accessibilità Web (WCAG 2.1 AA)

## Stato interventi — 3 dicembre 2026

Le sezioni successive conservano i rilievi originali dell'audit: numeri di riga e
descrizioni dei problemi si riferiscono alla versione precedente agli interventi.

### Configurazione attuale: mappa e anteprime con consenso preventivo

Su richiesta del titolare del progetto, la precedente soluzione senza banner
(mappa solo esterna e proxy miniature) è stata sostituita da servizi esterni
facoltativi, bloccati fino al consenso. Non basta visualizzare un banner: nessuna
risorsa del servizio deve essere caricata prima dell'autorizzazione.

- Google Maps: ripristinato l'iframe con percorso pedonale, renderizzato solo con
  consenso valido per Maps. Indirizzo, indicazioni e link esterno restano disponibili
  senza consenso. Nessun iframe vuoto o nascosto viene precaricato.
- YouTube: il feed pubblico continua a essere recuperato sul server; le miniature
  provengono direttamente da un host Google fisso solo dopo il consenso YouTube.
  Rimosso il proxy. Senza consenso si mostrano schede locali con titoli e link esterni.
  Nessun lettore video incorporato. Non ci sono preconnect o preload dei servizi.
- Banner con azioni di pari rilievo “Rifiuta tutti”, “Personalizza”, “Accetta tutti”;
  la X rifiuta i servizi facoltativi. Nessuna opzione preselezionata e nessun consenso
  implicito allo scroll o alla navigazione. Link all'informativa accessibile dal banner.
- Preferenze separate per Maps e YouTube in una finestra con gestione del focus e
  navigazione da tastiera; salvataggio esplicito, chiusura senza salvare e riapertura
  dal footer e dai contenuti bloccati. Il rifiuto non blocca il sito o i form.
- Scelte memorizzate nella chiave tecnica di localStorage `msdf-cookie-consent`,
  con versione, booleani dei servizi, data di scelta e scadenza a sei mesi. Stessa
  durata per accettazione e rifiuto; dati assenti, non validi, obsoleti o scaduti
  equivalgono a nessun consenso. Se lo storage non è disponibile si usa solo memoria
  nella pagina corrente. Nessun identificativo del visitatore viene creato.
- La revoca rimuove subito i contenuti del servizio, si sincronizza con le altre
  schede tramite l'evento storage e impedisce nuovi caricamenti. Anche la scadenza
  a pagina aperta disattiva le risorse. Non è possibile eliminare dal nostro dominio
  i cookie già impostati da Google: il limite è spiegato nelle preferenze e nella policy.
- Nessun analytics o circuito pubblicitario della scuola aggiunto. Font e immagini
  della scuola restano auto-ospitati. Google può usare cookie e identificatori dopo
  il consenso: rimossi i precedenti claim assoluti “zero cookie di profilazione”.
- Dati pubblicati centralizzati in [src/lib/site-info.ts](src/lib/site-info.ts):
  P.IVA/C.F. `11939370968`, telefono `+39 380 867 6338`, email e indirizzo già
  presenti nel sito. Nessun dato amministrativo è stato inventato. Allineati il
  JSON-LD, il profilo Instagram e le condizioni sulle lezioni di prova gratuite.
- Le etichette dei campi e il numero fiscale nell'informativa erano già corretti
  nella versione effettivamente esaminata; mantenuti e resi condivisi dove utile.
- Sistemati i salti di livello dei titoli, i link di navigazione, il testo alternativo
  decorativo, il contrasto del footer e dei pulsanti, il focus da tastiera e lo stato
  accessibile dei filtri. Aggiunto un collegamento per saltare al contenuto principale
  e rispettata la preferenza di movimento ridotto.
- Informativa aggiornata: finalità, servizi e soggetti Google, possibili trasferimenti,
  collegamenti alle policy del fornitore, storage tecnico, scelta/revoca del consenso,
  font locali, sessionStorage per ripristino scroll e invio email tramite Resend.

### Verifiche tecniche eseguite

- Build di produzione e controlli TypeScript superati; lint senza errori
  (rimangono sei avvisi preesistenti di React Fast Refresh nei componenti UI).
- Tutti gli **82 test** superati e controllo formattazione superato.
- Test di regressione per parsing YouTube, validazione ID e consenso: rendering SSR
  senza risorse esterne anche con consenso salvato, nessun caricamento iniziale,
  rifiuto/X, accettazione, scelte indipendenti, salvataggio, revoca immediata,
  persistenza, sincronizzazione tra schede, scadenza e storage bloccato/corrotto.
- Nell'ambiente locale di verifica, Node segnala `SELF_SIGNED_CERT_IN_CHAIN`
  verso il feed YouTube: resta disponibile l'elenco di video esistente. La verifica
  TLS non è stata disabilitata. Le miniature ora sono richieste dal browser dopo
  il consenso e non dipendono più dai certificati TLS del server Node.
- I controlli della precedente revisione hanno verificato sulle cinque pagine
  pubbliche etichette dei campi, gerarchia dei titoli e assenza di errori JavaScript.
  Nuova verifica browser della build locale: nessuna richiesta esterna prima del
  consenso sulle cinque pagine; rifiuto persistente senza risorse esterne; consenso
  Maps con iframe ma senza miniature YouTube; consenso YouTube con richieste dirette
  a i.ytimg.com; revoca con immediata rimozione delle immagini. Verificati anche
  banner/dialog a 390 px, gestione focus e chiusura con Escape senza salvataggio.
  Ripetere i controlli nell'hosting effettivo e verificare il caricamento completo
  dei servizi, i loro cookie e le relative policy nella configurazione pubblicata.
- Contrasti misurati sui token di produzione: testo/pulsante primario **6,93:1**,
  testo primario su card **6,49:1**, testo secondario su card **8,44:1**.
  Questi controlli mirati non costituiscono una certificazione WCAG completa.

### Ancora da confermare dal titolare — nessun segnaposto pubblicato

- Ragione sociale e forma giuridica esatte; conferma ufficiale di P.IVA e C.F.
- Sede legale effettiva (l'indirizzo disponibile è indicato semplicemente come “Sede”).
- PEC, dati REA/capitale sociale oppure RASD/affiliazione, **se applicabili** alla
  forma giuridica accertata. Non si presume che tutti gli obblighi elencati
  nell'audit originale si applichino indistintamente all'attività.
- Contributi pubblici e relativi obblighi di trasparenza, se applicabili.
- Liberatorie foto/video e autorizzazioni per minori.
- DPA con Resend e altri fornitori, hosting effettivo, tempi di conservazione
  operativi e garanzie per eventuali trasferimenti internazionali.
- Inventario effettivo dei cookie/identificatori impostati da Google, relative
  durate e trasferimenti nella configurazione di produzione, da mantenere aggiornato.
- Adeguatezza della prova del consenso rispetto agli obblighi del titolare:
  l'implementazione conserva l'ultima scelta versionata sul dispositivo, non un
  registro centralizzato dei consensi. Nessun banner da solo certifica conformità
  GDPR o rende automaticamente leciti tutti i trasferimenti internazionali.

Il meccanismo segue i criteri tecnici delle
[Linee guida del Garante del 10 giugno 2021](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876),
senza sostituire la verifica legale/amministrativa del titolare o la verifica di
eventuali servizi aggiunti dall'hosting. L'informativa va completata con i dati e
le evidenze di produzione prima di dichiarare la piena conformità del sito.

---

**Progetto:** MS Dance Factory (Scuola di danza e accademia a Rho, Milano)  
**Direttore Artistico:** Marco Stra  
**Stack Tecnologico:** TanStack Start (React 19, Vite, Nitro, Tailwind CSS v4)  
**Riferimenti Normativi:**

- Regolamento UE 2016/679 (GDPR)
- D.Lgs. 196/2003 novellato dal D.Lgs. 101/2018 (Codice Privacy Italiano)
- Linee Guida Garante Privacy del 10 giugno 2021 su Cookie e altri strumenti di tracciamento
- Art. 35 D.P.R. 633/1972 (Obbligo Partita IVA in Home Page)
- Art. 2250 Codice Civile (Dati societari negli atti e siti web)
- Riforma dello Sport (D.Lgs. 36/2021) e L. 289/2002 per ASD / SSD
- Legge 124/2017, art. 1, commi 125-129 (Trasparenza Contributi Pubblici per Terzo Settore e Associazioni)
- Legge 633/1941, artt. 96-97 (Protezione del diritto d'autore e utilizzo del ritratto/immagine)
- WCAG 2.1 Livello AA (Web Content Accessibility Guidelines)

---

## 1. 🔴 Critico: Rischio Sanzioni Legali & Non Conformità GDPR

Violazioni normative e incongruenze legali dirette riscontrate nella codebase con rischio sanzionatorio da parte del Garante per la Protezione dei Dati Personali o dell'Agenzia delle Entrate.

---

### 1.1. Inclusione Diretta di Google Maps senza Blocco Preventivo (Mancanza Cookie Banner)

- **File:** `src/routes/index.tsx` (righe 352-361)
- **Problema:** L'`<iframe>` di Google Maps viene caricato direttamente al caricamento della pagina o tramite lazy loading del browser:
  ```tsx
  <iframe
    title="Percorso a piedi da MIND Accesso OVEST a MS Dance Factory"
    src="https://maps.google.com/maps?saddr=45.522008737905146,9.08798205386315&daddr=Via+Giuseppe+di+Vittorio+2b+Rho&dirflg=w&output=embed"
    width="100%"
    height="420"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  />
  ```
- **Violazione Legale:** Iframe e servizi di Google caricano script e rilasciano cookie o identificatori terzi (Google LLC, server USA), trasferendo l'indirizzo IP del visitatore senza previo consenso.
- **Incongruenza Dichiarata:** In `src/routes/privacy.tsx` (righe 217-244) viene espressamente dichiarato:

  > _"Zero cookie di profilazione... Questo sito fa uso unicamente di variabili di sessione e cookie tecnici strettamente necessari... per l'installazione di soli cookie tecnici non è richiesto il preventivo consenso dell'utente né la visualizzazione di un banner invasivo"_.

  Questa dichiarazione è **giuridicamente e tecnicamente falsa** finché l'iframe di Google Maps è presente senza consenso preventivo.

- **Soluzione Raccomandata (Zero-Cookie / Nessun Cookie Banner Invasivo):** Sostituire l'iframe con una **Static Map Facade** (scheda con indicazioni chiare e pulsante di reindirizzamento a Google Maps esterno):
  ```tsx
  {
    /* Sostituzione dell'iframe in src/routes/index.tsx */
  }
  <div className="relative min-h-[320px] w-full rounded-2xl border border-border bg-card/60 p-8 text-center flex flex-col items-center justify-center">
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary mb-4">
      <MapPin className="h-6 w-6" />
    </div>
    <h3 className="display-title text-2xl sm:text-3xl text-foreground">Raggiungi la Nostra Sede</h3>
    <p className="mt-2 text-sm text-muted-foreground max-w-md leading-relaxed">
      Via Giuseppe Di Vittorio 2/B, 20017 Rho (Milano)
      <br />A 5 minuti a piedi da <strong>M1 Rho Fiera</strong> (Uscita MIND Accesso Ovest)
    </p>
    <a
      href="https://maps.google.com/maps?saddr=45.522008737905146,9.08798205386315&daddr=Via+Giuseppe+di+Vittorio+2b+Rho&dirflg=w"
      target="_blank"
      rel="noopener noreferrer"
      className="neon-glow mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
    >
      <Navigation className="h-4 w-4" />
      Apri percorso a piedi su Google Maps
      <ExternalLink className="h-3.5 w-3.5 opacity-80" />
    </a>
  </div>;
  ```

---

### 1.2. Placeholder P.IVA `99999999999` e Dati Fiscali Discordanti

- **File:** `src/routes/privacy.tsx` (riga 79)
- **Problema:** Nella pagina Privacy ufficiale, alla voce _Titolare del Trattamento_, la Partita IVA / Codice Fiscale è valorizzata con il segnaposto `99999999999`:
  ```tsx
  <span className="font-semibold text-primary">Partita IVA / C.F.:</span>
  <span className="font-mono">99999999999</span>
  ```
  Nel footer globale (`src/components/Footer.tsx`, righe 45-47) compare invece `11939370968`.
- **Violazione Legale:** Art. 13 GDPR (trasparenza e corretta identificazione del titolare). Sanzionabile per omessa/erronea informativa all'interessato.

---

### 1.3. Omissione della Ragione Sociale / Forma Giuridica e Mancanza Dati Societari nel Footer

- **File:** `src/components/Footer.tsx` (righe 40-63)
- **Problema:** Il footer riporta solo la denominazione generica _"MS Dance Factory"_ e _"Sede: Via Giuseppe Di Vittorio 2/B, 20017 Rho (Milano)"_.
- **Violazione Legale:**
  - **Art. 35 D.P.R. 633/1972:** È obbligatorio indicare in home page il numero di Partita IVA e la corretta ragione sociale dell'ente/ditta titolare.
  - **Se Associazione o Società Sportiva Dilettantistica (ASD o SSD):** La Riforma dello Sport (D.Lgs. 36/2021) impone che la denominazione sociale espliciti la finalità sportiva dilettantistica (es. _"MS Dance Factory Associazione Sportiva Dilettantistica"_ o _"A.S.D."_), l'indicazione della _Sede Legale_, l'eventuale codice affiliato EPS/Federazione e il numero di registrazione al **RASD** (Registro Nazionale delle Attività Sportive Dilettantistiche).
  - **Se Società di Capitali (es. S.r.l. o S.S.D. a r.l.):** L'art. 2250 c.c. impone l'indicazione di: _Sede Legale_, _Ufficio del Registro delle Imprese e numero REA_, _Capitale sociale deliberato e versato_, eventuale liquidazione o socio unico.
  - **PEC (Posta Elettronica Certificata):** Obbligatoria per tutti gli enti iscritti al Registro Imprese / REA.
  - **Legge 124/2017 (Trasparenza Contributi Pubblici):** Se l'ente percepisce contributi o sussidi dalla Pubblica Amministrazione superiori a 10.000 € annui, sussiste l'obbligo di pubblicazione annuale sul sito entro il 30 giugno.

---

### 1.4. Telefono Fittizio nei Dati Strutturati Schema.org

- **File:** `src/routes/__root.tsx` (riga 94)
- **Problema:** Nel blocco JSON-LD per i motori di ricerca è inserito un numero fittizio:
  ```json
  "telephone": "+39 347 000 0000"
  ```
  Mentre in `src/routes/index.tsx` (riga 393) il contatto reale per gli utenti è `+39 380 867 6338`.
- **Rischio:** Penalizzazione SEO per dati contrastanti e incoerenza nella rappresentazione dell'attività commerciale/sportiva.

---

### 1.5. Chiamate Dirette a Thumbnail Esterne YouTube (`i.ytimg.com`)

- **File:** `src/lib/youtube.ts` (riga 20, 27, 34, 41, 48, 55, 87) e `src/components/dance/YouTubeSection.tsx` (righe 74-79)
- **Problema:** Le miniature dei video puntano a `https://i3.ytimg.com/vi/...` o `https://i.ytimg.com/vi/...`. Il rendering diretto delle immagini dal browser dell'utente espone l'indirizzo IP del client a Google LLC.
- **Risoluzione:** Servire le miniature in locale o proxyarle tramite una route API interna (`/api/thumbnail?id=...`) per mantenere la promessa di assenza di trasferimenti IP non necessari dichiarata nella Privacy Policy.

---

## 2. 🟡 Miglioramenti Accessibilità e Semantica (WCAG 2.1 AA)

---

### 2.1. Form Privi di `<label>` Accessibili (Placeholder-Only)

- **File:** `src/routes/index.tsx` (righe 479-526)
- **Problema:** I campi di input (`nome`, `email`, `telefono`, `corso`, `messaggio`) non possiedono tag `<label>` o attributi `aria-label`/`id` associati, affidandosi esclusivamente al `placeholder`.
- **Violazione WCAG:** Criteri 1.3.1 (Info and Relationships), 3.3.2 (Labels or Instructions), 4.1.2 (Name, Role, Value).
- **Snippet di Codice Corretto:**
  ```tsx
  {
    /* src/routes/index.tsx - Form Accessibile */
  }
  <div className="mt-6 grid gap-4">
    <div>
      <label htmlFor="contact-nome" className="sr-only">
        Nome e cognome (obbligatorio)
      </label>
      <input
        id="contact-nome"
        required
        name="nome"
        autoComplete="name"
        placeholder="Nome e cognome"
        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
      />
    </div>

    <div>
      <label htmlFor="contact-email" className="sr-only">
        Indirizzo Email (obbligatorio)
      </label>
      <input
        id="contact-email"
        required
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Email"
        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
      />
    </div>

    <div>
      <label htmlFor="contact-telefono" className="sr-only">
        Numero di Telefono (opzionale)
      </label>
      <input
        id="contact-telefono"
        type="tel"
        name="telefono"
        autoComplete="tel"
        placeholder="Telefono (opzionale)"
        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
      />
    </div>

    <div>
      <label htmlFor="contact-corso" className="sr-only">
        Seleziona il Corso di interesse
      </label>
      <select
        id="contact-corso"
        name="corso"
        className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
        defaultValue=""
      >
        <option value="" disabled>
          Corso di interesse
        </option>
        {/* Elenco opzioni */}
      </select>
    </div>

    <div>
      <label htmlFor="contact-messaggio" className="sr-only">
        Il tuo messaggio (obbligatorio)
      </label>
      <textarea
        id="contact-messaggio"
        required
        name="messaggio"
        rows={4}
        placeholder="Il tuo messaggio"
        className="w-full resize-none rounded-md border border-input bg-background px-4 py-3 text-sm outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
      />
    </div>
  </div>;
  ```

---

### 2.2. Salti di Livello nella Gerarchia dei Titoli (`Headings Level Skipping`)

- **File:** `src/routes/accademia.tsx` (righe 492-531)
  - Sotto `<h2>Come Partecipare</h2>` i tre step utilizzano `<h4 className="display-title text-lg">` (righe 505, 517, 529), saltando il livello `<h3>`.
  - **Correzione:** Convertire gli `<h4>` in `<h3>`.
- **File:** `src/routes/shop.tsx` (righe 228 e 291-307)
  - Il banner _"Vetrina Ufficiale MSDF"_ usa un `<h3>` direttamente sotto l'`<h1>` senza un `<h2>`.
  - Nella card `id="info-sede"`, sono impiegati `<h4>` senza un `<h3>` genitore.
  - **Correzione:** Convertire il banner in un contenitore semantico o paragrafo con `role="note"`, e trasformare i sottotitoli in `<h3>`.
- **File:** `src/routes/index.tsx` (righe 285-295)
  - La sezione informativa metro usa un `<div>` privo di titolo `<h2>` che racchiude direttamente `<h3>A pochi minuti a piedi dalla M1 Rho Fiera</h3>`.
  - **Correzione:** Racchiudere il blocco in una `<section>` semantica con `<h2>Come Raggiungerci</h2>`.

---

### 2.3. Contrasto Cromatico e Leggibilità Testi Secondari (WCAG 1.4.3)

- **File:** `src/styles.css` (righe 46-68) e `src/components/Footer.tsx` (righe 41-68)
- **Problema:**
  1. I testi legali nel footer usano `text-[11px] text-muted-foreground/80` e `text-muted-foreground/60` su sfondo scuro (`oklch(0.13 ...)`), con un contrasto reale inferiore a **3:1** (il minimo WCAG AA è **4.5:1**).
  2. I pulsanti primari combinano testo bianco `primary-foreground` con lo sfondo rosso `primary` (`oklch(0.58 0.24 26)`). Con testi a corpo ridotto (`text-xs` o `text-sm`), il rapporto di contrasto (~3.38:1) è insufficiente rispetto alla soglia minima di 4.5:1.
- **Correzione in `Footer.tsx`:** Rimuovere l'opacità artificiale sul testo legale:
  ```tsx
  <div className="max-w-2xl space-y-1.5 border-t border-border/60 pt-6 text-xs text-foreground/80">
  ```
- **Correzione in `styles.css`:** Incrementare la luminosità di `--muted-foreground`:
  ```css
  --muted-foreground: oklch(0.75 0.01 285);
  ```

---

### 2.4. Stati `:focus-visible` per Navigazione da Tastiera

- **File:** `src/components/Header.tsx` (righe 36-84) e `src/routes/index.tsx` (righe 104-117, 144)
- **Problema:** I bottoni personalizzati mancano di indicatori di focus visibili conformi al criterio WCAG 2.4.7.
- **Correzione:** Applicare le classi Tailwind:
  ```css
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background
  ```
- **Navigazione Header:** Nella home page, i link di navigazione interna sono renderizzati come `<button onClick={() => handleNavClick("...")}>`. Per piena conformità semantica e accessibilità, dovrebbero essere regolari collegamenti ad àncora `<a href="#orari">` o `<Link to="/" hash="orari">`.

---

### 2.5. Immagine Decorativa di Sfondo

- **File:** `src/components/BackgroundLogo.tsx` (riga 25)
- **Problema:** L'immagine ha `alt="MS Dance Factory Logo Background"` pur essendo puramente decorativa e già racchiusa in un contenitore con `aria-hidden="true"`.
- **Correzione:** Impostare `alt=""` per prevenire letture ridondanti su screen reader.

---

## 3. 🟢 Checklist Dati da Richiedere al Titolare della Scuola di Ballo

Per completare la messa a norma del sito e sostituire tutti i segnaposto, richiedere al cliente/titolare le seguenti informazioni:

```markdown
### 📋 CHECKLIST DATI AMMINISTRATIVI, FISCALI E LEGALI

1. Forma Giuridica e Ragione Sociale Ufficiale:
   [ ] Denominazione registrata all'Agenzia delle Entrate (es. "MS Dance Factory A.S.D.",
   "MS Dance Factory S.S.D. a r.l." oppure ditta individuale "Marco Stra").

2. Dati Fiscali e Sede:
   [ ] Conferma Partita IVA: verificare se il numero 11939370968 corrisponde all'ente proprietario.
   [ ] Codice Fiscale: indicare il C.F. ufficiale dell'ente.
   [ ] Indirizzo esatto della SEDE LEGALE (via, civico, CAP, comune e provincia).
   Specificare se Via Giuseppe Di Vittorio 2/B a Rho è solo Sede Operativa o anche Legale.

3. Dati Sportivi / Societari Aggiuntivi:
   [ ] Se A.S.D. o S.S.D.: - Numero di iscrizione al RASD (Registro Nazionale delle Attività Sportive Dilettantistiche / CONI). - Ente di Promozione Sportiva (EPS) o Federazione di affiliazione (es. CSEN, OPES, FIDS, ASI) e codice. - Trasparenza contributi pubblici (Legge 124/2017): attestare se nel corso dell'ultimo anno
   sono stati percepiti contributi/sovvenzioni pubbliche superiori a 10.000 € (se sì: indicare ente erogatore, data, causale e importo per pubblicazione).
   [ ] Se Società di Capitali (S.r.l. / S.S.D. a r.l.): - Registro delle Imprese di competenza (es. Milano-Monza-Brianza-Lodi) e Numero REA. - Capitale Sociale deliberato e ammontare effettivamente versato.
   [ ] Indirizzo di Posta Elettronica Certificata (PEC) ufficiale.

4. Dati di Contatto Ufficiali:
   [ ] Numero di telefono ufficiale per la segreteria (confermare se utilizzare il +39 380 867 6338
   per allineare sia il sito web sia lo schema JSON-LD dei motori di ricerca).

5. Liberatorie Foto / Video e Tutela Minori (Legge 633/1941 e GDPR):
   [ ] Verificare la presenza agli atti delle liberatorie firmate per l'utilizzo dell'immagine e la
   pubblicazione online di allievi, ballerini e docenti ritratti nelle foto e nei video del sito.
   [ ] Verificare il consenso espresso e firmato degli esercenti la potestà genitoriale per tutti i
   ballerini minorenni presenti nelle foto della scuola e nelle classi baby.

6. Provider Invio Email (Resend):
   [ ] Configurazione chiave API `RESEND_API_KEY` e stipula del Data Processing Agreement (DPA)
   con Resend ai sensi dell'Art. 28 GDPR (in qualità di responsabile esterno del trattamento).
```

---

## 4. 📊 Matrice di Priorità Interventi

| Priorità  | Ambito                    | Azione Operativa Richiesta                                                       | Riferimento File                              |
| :-------- | :------------------------ | :------------------------------------------------------------------------------- | :-------------------------------------------- |
| **🔴 P0** | **GDPR / Privacy**        | Sostituire l'`<iframe>` Google Maps con una facciata statica                     | `src/routes/index.tsx#L352`                   |
| **🔴 P0** | **Fiscale / Trasparenza** | Correggere la P.IVA placeholder `99999999999`                                    | `src/routes/privacy.tsx#L79`                  |
| **🔴 P0** | **Dati Societari**        | Inserire ragione sociale esatta, sede legale, REA/RASD e PEC nel footer          | `src/components/Footer.tsx#L40`               |
| **🔴 P0** | **Dati Strutturati**      | Correggere il telefono fittizio `+39 347 000 0000` nel JSON-LD                   | `src/routes/__root.tsx#L94`                   |
| **🟡 P1** | **WCAG 2.1 AA**           | Aggiungere tag `<label>` accessibili a tutti i campi del form                    | `src/routes/index.tsx#L479`                   |
| **🟡 P1** | **WCAG 2.1 AA**           | Correggere la gerarchia dei titoli (evitare salti di livello `h2 -> h4`)         | `src/routes/accademia.tsx#L505`               |
| **🟡 P2** | **Accessibilità**         | Regolare contrasto cromatico testi secondari e aggiungere stati `:focus-visible` | `src/styles.css`, `src/components/Footer.tsx` |
