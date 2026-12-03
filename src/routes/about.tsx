import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useCallback, useEffect } from "react";
import {
  Theater,
  Users,
  Award,
  Flame,
  Heart,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Tv,
} from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import heroImg from "@/assets/hero.jpg";
import marcostra from "@/assets/marcostra.jpeg";
import { staff, type StaffRole } from "@/components/dance/data";
import { getYouTubeVideos } from "@/lib/youtube";
import { YouTubeSection } from "@/components/dance/YouTubeSection";

const creditsList = [
  { event: "Irama", detail: "Concerto Stadio San Siro (Milano)" },
  { event: "Clara", detail: "Tour Live & Videoclip musicali" },
  { event: "Benji e Fede", detail: "Videoclip musicali ufficiali" },
  {
    event: "Opening Act Star Internazionali",
    detail: "El Alfa, Beele, Nicky Jam, Gente de Zona, Anuel",
  },
  { event: "RTL 102.5 Summer Hits", detail: "Arena di Verona" },
  { event: "Produzioni Sky & Mediaset", detail: "Show televisivi e corpi di ballo" },
];

export const Route = createFileRoute("/about")({
  loader: async () => {
    const videos = await getYouTubeVideos();
    return { videos };
  },
  head: () => ({
    meta: [
      {
        title: "Chi Siamo & Marco Stra | MS Dance Factory — Scuola Danza Rho",
      },
      {
        name: "description",
        content:
          "Scopri la storia di MS Dance Factory a Rho (Milano) e del direttore artistico Marco Stra. Corpo docenti professionisti, masterclass ed energia urban alle porte di Milano.",
      },
      {
        name: "keywords",
        content:
          "marco stra, chi siamo ms dance factory, scuola danza rho, docenti ms dance factory, marco stra ballerino, hip hop rho fiera, heels milano",
      },
      {
        property: "og:title",
        content: "Chi Siamo & Marco Stra | MS Dance Factory — Scuola Danza Rho",
      },
      {
        property: "og:description",
        content:
          "La storia, la visione e i maestri di MS Dance Factory a Rho (Milano), fondata e diretta da Marco Stra.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.msdancefactory.it/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.msdancefactory.it/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { videos } = Route.useLoaderData();
  const [selectedTag, setSelectedTag] = useState<"Tutti" | StaffRole>("Tutti");

  const filteredStaff =
    selectedTag === "Tutti" ? staff : staff.filter((member) => member.tags.includes(selectedTag));

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    dragFree: true,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.reInit();
      emblaApi.scrollTo(0);
    }
  }, [selectedTag, emblaApi]);
  return (
    <>
      {/* Hero About */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-28 pb-16">
        <img
          src={heroImg}
          alt="Ballerini in movimento alla MS Dance Factory"
          width={1600}
          height={1104}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
          <div className="mb-4">
            <p className="text-xs sm:text-sm font-bold tracking-[0.3em] text-primary uppercase">
              MS DANCE FACTORY • CHI SIAMO
            </p>
          </div>
          <h1 className="display-title neon-text max-w-4xl text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] tracking-tight">
            <span className="sr-only">
              Chi Siamo — MS Dance Factory Scuola di Danza a Rho (Milano) di Marco Stra.{" "}
            </span>
            IL MOVIMENTO È<br />
            LA NOSTRA VOCE.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            Una casa per chi vive la musica nel corpo. A Rho, alle porte di Milano, abbiamo creato
            uno spazio libero, vibrante e professionale dove l'energia dell'hip-hop e delle danze
            urbane diventa arte.
          </p>
        </div>
      </section>

      {/* Philosophy Banner */}
      <section className="border-y border-border/80 bg-card/40 py-12">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="text-xs font-bold tracking-[0.35em] text-primary uppercase">
            La nostra filosofia
          </p>
          <p className="display-title neon-text mt-3 text-3xl sm:text-5xl md:text-6xl tracking-wide">
            "DANCE FIRST. THINK LATER. IT’S THE NATURAL ORDER."
          </p>
          <p className="font-signature text-xl sm:text-2xl text-primary mt-3">Marco Stra</p>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="grain-fade py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
            <div>
              <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
                La nostra storia
              </span>
              <h2 className="display-title mt-4 text-4xl sm:text-5xl">
                Dalla passione alla realtà
              </h2>
              <div className="mt-6 space-y-4 text-base text-muted-foreground leading-relaxed">
                <p>
                  <strong>MS Dance Factory</strong> nasce da un sogno e dalla determinazione del suo
                  fondatore e direttore artistico <strong>Marco Stra</strong>: creare un luogo in
                  cui la danza non fosse soltanto formazione, ma anche espressione, condivisione e
                  opportunità.
                </p>
                <p>
                  Un progetto nato dalla passione per la danza urbana, con l'obiettivo di unire la
                  preparazione tecnica delle migliori accademie all'energia, alla libertà e
                  all'autenticità della cultura street.
                </p>
                <p>
                  Da un piccolo gruppo di allievi e insegnanti accomunati dalla stessa passione, MS
                  Dance Factory è cresciuta fino a diventare una realtà di riferimento nel panorama
                  della danza a Milano, accogliendo ogni anno centinaia di ballerini di tutte le età
                  e livelli.
                </p>

                <div className="border-l-2 border-primary/70 pl-4 py-1 my-2">
                  <p className="text-lg font-semibold text-foreground italic">
                    Ma MS Dance Factory è molto più di una scuola di danza.
                  </p>
                </div>

                <p>
                  È un luogo in cui il talento viene coltivato, valorizzato e accompagnato verso il
                  mondo professionale. Attraverso la formazione, i percorsi accademici, le audizioni
                  e le collaborazioni con importanti produzioni artistiche, offriamo ai nostri
                  ballerini opportunità concrete di crescita e di lavoro.
                </p>
                <p>
                  Concerti, programmi televisivi, videoclip musicali, eventi internazionali, sfilate
                  di moda e spettacoli dal vivo: esperienze che permettono ai nostri talenti di
                  trasformare la passione in professione, condividendo il palco con grandi artisti e
                  importanti brand.
                </p>

                <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 my-3">
                  <p className="text-xs font-bold tracking-widest text-primary uppercase">
                    La nostra filosofia è semplice:
                  </p>
                  <p className="display-title text-xl sm:text-2xl text-foreground mt-1 tracking-wide">
                    FROM DANCER TO PERFORMER
                  </p>
                </div>

                <p>
                  Crediamo che ogni ballerino abbia un potenziale da esprimere e che il nostro
                  compito sia fornirgli gli strumenti, la fiducia e le occasioni per farlo emergere.
                </p>
                <p>
                  Ogni giorno, nelle nostre sale, costruiamo molto più di semplici coreografie:
                  formiamo artisti, creiamo legami e trasformiamo sogni in possibilità concrete.
                </p>

                <p className="text-foreground font-medium pt-2">
                  Perché MS Dance Factory non è soltanto un posto in cui imparare a ballare. È un
                  posto in cui crescere, distinguersi e costruire il proprio futuro.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-border pt-8">
                <div>
                  <p className="display-title text-3xl sm:text-4xl text-primary">500+</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    Allievi formati
                  </p>
                </div>
                <div>
                  <p className="display-title text-3xl sm:text-4xl text-primary">7+</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    Discipline
                  </p>
                </div>
                <div>
                  <p className="display-title text-3xl sm:text-4xl text-primary">4</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    Crew Agonistiche
                  </p>
                </div>
                <div>
                  <p className="display-title text-3xl sm:text-4xl text-primary">2</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                    Sale attrezzate
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm md:sticky md:top-28">
              <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <img
                  src={marcostra}
                  alt="Marco Stra, Fondatore e Direttore Artistico MS Dance Factory"
                  width={800}
                  height={900}
                  className="w-full object-cover aspect-[4/5]"
                />
                <div className="p-6 bg-gradient-to-t from-card via-card/90 to-card/60">
                  <p className="text-xs font-bold tracking-widest text-primary uppercase">
                    Direzione Artistica
                  </p>
                  <h3 className="display-title text-2xl sm:text-3xl mt-1">Marco Stra</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Coreografo, performer e mentore. Con anni di esperienza nel mondo dello
                    spettacolo e delle competizioni internazionali, guida le crew della scuola e il
                    programma accademico con rigore e visione.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Esperienze Professionali & Crediti */}
      <section className="border-t border-border py-20 sm:py-28 bg-card/30">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
                Esperienze Professionali
              </span>
              <h2 className="display-title mt-2 text-4xl sm:text-5xl">
                Esperienze che hanno segnato il percorso
              </h2>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Durante l'anno gli allievi e i performer MSDF partecipano attivamente a produzioni e
                progetti reali al fianco di star nazionali e internazionali. Esperienze sul palco
                che trasformano la passione in professione.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground">
              <Tv className="h-4 w-4 text-primary" />
              <span>TV • Live Show • Videoclip • Arena</span>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {creditsList.map((item) => (
              <div
                key={item.event}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/60 hover:shadow-lg"
              >
                <Trophy className="h-5 w-5 text-primary" />
                <h3 className="display-title text-2xl mt-3 group-hover:text-primary transition-colors">
                  {item.event}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Final Show Highlight */}
          <div className="mt-10 rounded-2xl border border-border bg-gradient-to-r from-card via-card/90 to-primary/10 p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  Appuntamento Annuale
                </span>
                <h3 className="display-title text-3xl mt-1">Final Show Professionale</h3>
                <p className="mt-2 text-sm text-muted-foreground max-w-2xl">
                  Ogni anno gli allievi salgono sul palco per una grande produzione teatrale con
                  scenografie, luci, regia audio di livello assoluto davanti a migliaia di
                  spettatori. Un traguardo indimenticabile che celebra il talento e segna l'avvio
                  della carriera.
                </p>
              </div>
              <span className="rounded-full bg-primary/20 border border-primary/40 px-5 py-2 text-xs font-bold text-primary uppercase tracking-widest shrink-0">
                Live on Stage
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
              I nostri pilastri
            </span>
            <h2 className="display-title mt-4 text-4xl sm:text-5xl">Cosa ci guida ogni giorno</h2>
            <p className="mt-4 text-sm sm:text-base text-muted-foreground">
              Non insegniamo solo sequenze di passi. Costruiamo consapevolezza, forza mentale e
              senso di comunità.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <Flame className="h-8 w-8 text-primary" />
              <h3 className="display-title text-2xl mt-4">Passione Pura</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                L'amore viscerale per il ritmo e il freestyle. Ballare senza filtri, tirando fuori
                la propria verità interiore.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <Award className="h-8 w-8 text-primary" />
              <h3 className="display-title text-2xl mt-4">Tecnica Rigorosa</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Dallo studio del peso corporeo alle isolazioni e al timing musicale: la libertà sul
                palco nasce dal controllo tecnico.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <Users className="h-8 w-8 text-primary" />
              <h3 className="display-title text-2xl mt-4">Community & Crew</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Una seconda famiglia. Sostegno reciproco, condivisione e crescita insieme dentro e
                fuori la sala prove.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60">
              <Theater aria-hidden="true" className="h-8 w-8 text-primary" />
              <h3 className="display-title text-2xl mt-4">Palco & Opportunità</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Showcase, contest, videoclip ed eventi dal vivo: percorsi reali che collegano
                l'allenamento al mondo professionale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* YouTube Video Section */}
      <YouTubeSection videos={videos} />

      {/* Staff & Maestri */}
      <section id="staff" className="scroll-mt-24 border-t border-border py-20 sm:py-28 grain-fade">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
                I Nostri Maestri
              </span>
              <h2 className="display-title mt-2 text-4xl sm:text-5xl">Il Corpo Docenti</h2>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                Professionisti della scena urban, performer televisivi e maestri accademici. Filtra
                per visualizzare i docenti della scuola aperta a tutti o del percorso accademico.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 sm:justify-end">
              {(["Tutti", "Scuola", "Accademia"] as const).map((tag) => {
                const count =
                  tag === "Tutti" ? staff.length : staff.filter((s) => s.tags.includes(tag)).length;
                const isSelected = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={
                      isSelected
                        ? "neon-glow rounded-full bg-primary px-4 py-2 text-xs font-bold tracking-widest text-primary-foreground uppercase shadow-md cursor-pointer transition-transform scale-102"
                        : "rounded-full border border-border bg-card px-4 py-2 text-xs font-bold tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground hover:bg-secondary/40 cursor-pointer"
                    }
                  >
                    {tag} <span className="ml-1 opacity-75 text-[10px]">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Carousel Arrows - Situated directly above the photos */}
          <div className="mt-8 flex items-center justify-end gap-2">
            <button
              onClick={scrollPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-primary/60 hover:text-foreground hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
              aria-label="Insegnante precedente"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={scrollNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:border-primary/60 hover:text-foreground hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
              aria-label="Insegnante successivo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Teachers Carousel */}
          <div className="mt-3 overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
            <div className="flex gap-5">
              {filteredStaff.map((teacher) => (
                <div
                  key={teacher.name}
                  className="min-w-0 flex-[0_0_85%] sm:flex-[0_0_45%] md:flex-[0_0_30%] lg:flex-[0_0_23.5%]"
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/60 hover:shadow-xl">
                    <div className="relative aspect-square overflow-hidden bg-secondary/30">
                      <img
                        src={teacher.image}
                        alt={`Ritratto di ${teacher.name}, docente MS Dance Factory`}
                        width={700}
                        height={700}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

                      {/* Tags badge */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {teacher.tags.map((tag) => (
                          <span
                            key={tag}
                            className={
                              tag === "Accademia"
                                ? "neon-glow rounded-full bg-primary px-2.5 py-0.5 text-[9px] font-extrabold tracking-widest text-primary-foreground uppercase shadow-md"
                                : "rounded-full bg-secondary/90 border border-border px-2.5 py-0.5 text-[9px] font-bold tracking-widest text-foreground/90 uppercase backdrop-blur"
                            }
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="display-title text-2xl">{teacher.name}</h3>
                      <p className="mt-1 text-xs font-semibold tracking-wider text-primary uppercase">
                        {teacher.styles}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground flex-1">
                        {teacher.bio}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Join Us */}
      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h2 className="display-title text-4xl sm:text-5xl md:text-6xl">
            Pronto a entrare nella nostra <span className="neon-text">Factory</span>?
          </h2>
          <p className="mt-6 text-base text-muted-foreground sm:text-lg max-w-xl mx-auto">
            Vieni a conoscerci di persona nella nostra sede a Rho. Scopri i corsi attivi, il
            percorso accademico o fissa un colloquio conoscitivo.
          </p>
          <div className="mt-9 flex flex-wrap justify-center items-center gap-4">
            <Link
              to="/"
              hash="corsi"
              className="neon-glow inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold tracking-widest text-primary-foreground uppercase transition-transform hover:scale-105"
            >
              Scopri i corsi
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              hash="contatti"
              className="rounded-full border border-border px-8 py-4 text-sm font-bold tracking-widest uppercase transition-colors hover:bg-secondary"
            >
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
