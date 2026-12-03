import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Shirt, ShieldCheck, MapPin, Info } from "lucide-react";
import felpaImg from "@/assets/felpa.jpeg";
import magliettaImg from "@/assets/maglietta.jpeg";
import pantaloneImg from "@/assets/pantalone.jpeg";
import topImg from "@/assets/top.jpeg";
import bagImg from "@/assets/shop-bag.jpeg";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      {
        title: "Official Showcase | MS Dance Factory Merch & Streetwear — Marco Stra",
      },
      {
        name: "description",
        content:
          "Vetrina ufficiale streetwear e dance gear di MS Dance Factory e Marco Stra. Felpe oversize, t-shirt, top crop e accessori: campionario e informazioni disponibili presso la nostra sede a Rho (Milano).",
      },
      {
        name: "keywords",
        content:
          "showcase ms dance factory, felpe marco stra, streetwear danza milano, merch msdf, abbigliamento hip hop rho",
      },
      {
        property: "og:title",
        content: "Official Showcase | MS Dance Factory Merch & Streetwear — Marco Stra",
      },
      {
        property: "og:description",
        content:
          "Vetrina ufficiale streetwear e dance gear per allievi e supporter della MS Dance Factory a Rho. Campionario ed informazioni presso la sede.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.msdancefactory.it/shop" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.msdancefactory.it/shop" }],
  }),
  component: ShopPage,
});

type ProductColor = {
  name: string;
  colorClass: string;
  borderClass?: string;
};

type Product = {
  id: string;
  name: string;
  category: "hoodies" | "tshirts" | "tops" | "pants" | "bags";
  tag?: string;
  description: string;
  image: string;
  colors?: ProductColor[];
};

const products: Product[] = [
  {
    id: "hoodie-official-msdf",
    name: "MSDF Official Hoodie",
    category: "hoodies",
    tag: "BEST SELLER",
    description:
      "Felpa oversize con cappuccio in french terry nero premium. Logo centrale MS Dance Factory con accenti neon, tasca marsupio e claim iconico 'DANCE FIRST. THINK LATER.' serigrafato lungo la manica.",
    image: felpaImg,
    colors: [{ name: "Nero", colorClass: "bg-neutral-900", borderClass: "border-neutral-600" }],
  },
  {
    id: "tee-classic-msdf",
    name: "T-Shirt Classic Logo MSDF",
    category: "tshirts",
    tag: "ESSENTIAL",
    description:
      "T-shirt girocollo in 100% cotone pettinato pesante con fit contemporaneo. Logo ufficiale MS Dance Factory sul petto con dettagli in rosso fuoco.",
    image: magliettaImg,
    colors: [{ name: "Nero", colorClass: "bg-neutral-900", borderClass: "border-neutral-600" }],
  },
  {
    id: "top-crop-msdf",
    name: "MSDF Crop Top",
    category: "tops",
    tag: "MUST-HAVE",
    description:
      "Top crop sagomato con spalline sottili in tessuto tecnico elasticizzato traspirante e logo geometrico MSDF sul fondo. Perfetto per Heels, Commercial, Dancehall e workout.",
    image: topImg,
    colors: [
      { name: "Nero", colorClass: "bg-neutral-950", borderClass: "border-neutral-700" },
      { name: "Bianco", colorClass: "bg-neutral-100", borderClass: "border-neutral-300" },
    ],
  },
  {
    id: "pants-baggy-msdf",
    name: "MSDF Baggy Sweatpants",
    category: "pants",
    tag: "NEW DROP",
    description:
      "Pantalone tuta oversize dal fit baggy a gamba larga, con elastico arricciato in vita, coulisse regolabile e lettering MSDANCEFACTORY serigrafato a contrasto.",
    image: pantaloneImg,
    colors: [{ name: "Nero", colorClass: "bg-neutral-900", borderClass: "border-neutral-600" }],
  },
  {
    id: "bag-urban-duffle",
    name: "MSDF Urban Dancer Duffle Bag",
    category: "bags",
    tag: "ACCESSORI",
    description:
      "Borsone sportivo rinforzato con scomparto portascarpe ventilato, tasche multifunzione e tracolla ergonomica imbottita. Grafica ufficiale MSDF e claim 'Dance first. It's more than a dance here'. Disponibile in 2 colorazioni (Nero e Rosso).",
    image: bagImg,
    colors: [
      { name: "Nero", colorClass: "bg-neutral-950", borderClass: "border-neutral-700" },
      { name: "Rosso", colorClass: "bg-red-600", borderClass: "border-red-500" },
    ],
  },
];

function ProductCard({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(
    product.colors?.[0] ?? null,
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:border-primary/60 hover:shadow-2xl">
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary/30">
        <img
          src={product.image}
          alt={product.name}
          width={800}
          height={1000}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        {product.tag && (
          <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 text-[10px] font-bold tracking-widest text-primary-foreground uppercase shadow-lg">
            {product.tag}
          </span>
        )}
        <div className="absolute bottom-3 right-4 flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur-md border border-border/60 shadow-md">
          <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>In Sede</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="display-title text-2xl group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
      </div>
    </article>
  );
}

function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Hero Shop */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden pt-28 pb-16">
        <img
          src={heroImg}
          alt="Streetwear MS Dance Factory"
          width={1600}
          height={1104}
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/50" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5">
          <div className="mb-4">
            <p className="text-xs sm:text-sm font-bold tracking-[0.3em] text-primary uppercase">
              OFFICIAL SHOWCASE • STREETWEAR & MERCH
            </p>
          </div>
          <h1 className="display-title neon-text max-w-4xl text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.92] tracking-tight">
            MSDF APPAREL &<br />
            DANCE GEAR
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            Vetrina ufficiale della collezione MS Dance Factory. Capi dal taglio streetwear
            contemporaneo e accessori pensati per le sessioni in sala. Per informazioni su taglie,
            campionario e disponibilità, vieni a trovarci direttamente al desk della scuola a Rho.
          </p>
        </div>
      </section>

      {/* Info notice bar
      <section className="border-y border-border bg-card/50 py-4">
        <div className="mx-auto max-w-6xl px-5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-foreground/90">
            <MapPin className="h-4 w-4 text-primary shrink-0" />
            <span>Informazioni e disponibilità presso la <strong>Direzione MSDF</strong> a Rho</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/90">
            <Shirt aria-hidden="true" className="h-4 w-4 text-primary shrink-0" />
            <span>Tessuti premium 100% cotone pesante e dettagli curati</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/90">
            <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
            <span>Campionario disponibile in sede per toccare con mano la qualità</span>
          </div>
        </div>
      </section> */}

      {/* Showcase notice banner */}
      <div className="mx-auto max-w-6xl px-5 pt-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/20 p-2.5 text-primary shrink-0">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <p role="note" className="text-sm sm:text-base font-bold text-foreground">
                Vetrina Ufficiale MSDF — Informazioni in Sede
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                Questa pagina funge da vetrina espositiva della nostra collezione. Per conoscere
                disponibilità, dettagli, verificare le taglie e richiedere informazioni, passa a
                trovarci al desk della scuola.
              </p>
            </div>
          </div>
          <a
            href="#info-sede"
            className="neon-border shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wider text-foreground uppercase transition-transform hover:scale-105"
          >
            Come Funziona
          </a>
        </div>
      </div>

      {/* Catalog */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">
                Vetrina Capi
              </span>
              <h2 className="display-title mt-2 text-4xl sm:text-5xl">I Capi della Collezione</h2>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "Tutti" },
                { id: "hoodies", label: "Felpe" },
                { id: "tshirts", label: "T-Shirt" },
                { id: "tops", label: "Top" },
                { id: "pants", label: "Pantaloni" },
                { id: "bags", label: "Borsoni" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  aria-pressed={selectedCategory === cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={
                    selectedCategory === cat.id
                      ? "neon-glow rounded-full bg-primary px-5 py-2.5 text-xs font-bold tracking-widest text-primary-foreground uppercase"
                      : "rounded-full border border-border bg-card px-5 py-2.5 text-xs font-bold tracking-widest text-muted-foreground uppercase transition-colors hover:text-foreground"
                  }
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product grid */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {/* How to purchase / info card */}
          <div
            id="info-sede"
            className="neon-border mt-16 rounded-2xl bg-card/70 p-8 backdrop-blur"
          >
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  01. Prova in sede
                </span>
                <h3 className="display-title text-xl mt-2">Campionario disponibile</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  I capi della collezione sono esposti nella hall della scuola: puoi vederli da
                  vicino, toccare con mano la qualità del tessuto e verificare la vestibilità.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  02. Informazioni al Desk
                </span>
                <h3 className="display-title text-xl mt-2">Chiedi in segreteria</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Per conoscere tutti i dettagli, chiedere informazioni sulle taglie disponibili o
                  richiedere il tuo capo, vieni a trovarci alla segreteria della scuola a Rho.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">
                  03. Supporta le Crew
                </span>
                <h3 className="display-title text-xl mt-2">Progetto Dance Factory</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Indossare il merchandising ufficiale contribuisce a sostenere la scuola e a
                  finanziare le trasferte e le competizioni delle nostre crew agonistiche.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>
                  Ci trovi in <strong>Via Giuseppe Di Vittorio 2/B, 20017 Rho (Milano)</strong>
                </span>
              </div>
              <span className="font-semibold text-foreground/80">
                MS Dance Factory • Direzione & Segreteria
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
