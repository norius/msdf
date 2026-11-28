import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";

const focusRingClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

export function Header() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [isOpen, setIsOpen] = useState(false);

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnchorClick = (id: string) => {
    if (!isHome) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3">
        <Link
          to="/"
          onClick={isHome ? handleHomeClick : undefined}
          className={`min-w-0 hover:opacity-90 transition-opacity ${focusRingClass}`}
        >
          <p className="display-title truncate text-xl leading-none sm:text-2xl">MS DANCE FACTORY</p>
          <p className="neon-text font-signature -mt-0.5 text-base italic sm:text-lg">Marco Stra</p>
        </Link>

        <nav aria-label="Menu principale" className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link
            to="/"
            onClick={isHome ? handleHomeClick : undefined}
            className={`hidden transition-colors hover:text-foreground sm:block ${
              isHome ? "text-primary font-medium" : ""
            } ${focusRingClass}`}
          >
            Home
          </Link>
          <Link
            to="/"
            hash="orari"
            onClick={() => handleAnchorClick("orari")}
            className={`hidden transition-colors hover:text-foreground sm:block ${focusRingClass}`}
          >
            Orari
          </Link>
          <Link
            to="/"
            hash="corsi"
            onClick={() => handleAnchorClick("corsi")}
            className={`hidden transition-colors hover:text-foreground sm:block ${focusRingClass}`}
          >
            Corsi
          </Link>
          <Link
            to="/about"
            hash="staff"
            className={`hidden transition-colors hover:text-foreground md:block ${focusRingClass}`}
          >
            Staff
          </Link>
          <Link
            to="/accademia"
            className={`hidden transition-colors sm:block ${
              location.pathname === "/accademia"
                ? "text-primary font-medium"
                : "hover:text-foreground"
            } ${focusRingClass}`}
          >
            Accademia
          </Link>
          <Link
            to="/about"
            className={`hidden transition-colors sm:block ${
              location.pathname === "/about" ? "text-primary font-medium" : "hover:text-foreground"
            } ${focusRingClass}`}
          >
            About us
          </Link>
          <Link
            to="/shop"
            className={`hidden transition-colors sm:block ${
              location.pathname === "/shop" ? "text-primary font-medium" : "hover:text-foreground"
            } ${focusRingClass}`}
          >
            Shop
          </Link>
          <Link
            to="/"
            hash="contatti"
            onClick={() => handleAnchorClick("contatti")}
            className="neon-border shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-widest text-foreground uppercase transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Iscriviti
          </Link>

          {/* Mobile menu sheet trigger (sm:hidden) */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground sm:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label="Apri menu di navigazione"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Menu</span>
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] border-l border-border/60 bg-background/95 backdrop-blur-xl p-6 flex flex-col"
            >
              <SheetHeader className="text-left">
                <SheetTitle>
                  <div className="min-w-0">
                    <p className="display-title truncate text-2xl leading-none">MS DANCE FACTORY</p>
                    <p className="neon-text font-signature -mt-0.5 text-lg italic">Marco Stra</p>
                  </div>
                </SheetTitle>
              </SheetHeader>
              <div className="mt-8 flex flex-col gap-5 text-base text-muted-foreground">
                <Link
                  to="/"
                  onClick={() => {
                    setIsOpen(false);
                    if (isHome) handleHomeClick();
                  }}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider ${
                    location.pathname === "/" ? "text-primary" : "hover:text-foreground"
                  } ${focusRingClass}`}
                >
                  Home
                </Link>
                <Link
                  to="/"
                  hash="orari"
                  onClick={() => {
                    setIsOpen(false);
                    handleAnchorClick("orari");
                  }}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider hover:text-foreground ${focusRingClass}`}
                >
                  Orari
                </Link>
                <Link
                  to="/"
                  hash="corsi"
                  onClick={() => {
                    setIsOpen(false);
                    handleAnchorClick("corsi");
                  }}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider hover:text-foreground ${focusRingClass}`}
                >
                  Corsi
                </Link>
                <Link
                  to="/about"
                  hash="staff"
                  onClick={() => setIsOpen(false)}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider hover:text-foreground ${focusRingClass}`}
                >
                  Staff
                </Link>
                <Link
                  to="/accademia"
                  onClick={() => setIsOpen(false)}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider ${
                    location.pathname === "/accademia" ? "text-primary" : "hover:text-foreground"
                  } ${focusRingClass}`}
                >
                  Accademia
                </Link>
                <Link
                  to="/about"
                  onClick={() => setIsOpen(false)}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider ${
                    location.pathname === "/about" ? "text-primary" : "hover:text-foreground"
                  } ${focusRingClass}`}
                >
                  About us
                </Link>
                <Link
                  to="/shop"
                  onClick={() => setIsOpen(false)}
                  className={`text-left transition-colors text-xl font-semibold uppercase tracking-wider ${
                    location.pathname === "/shop" ? "text-primary" : "hover:text-foreground"
                  } ${focusRingClass}`}
                >
                  Shop
                </Link>
                <Link
                  to="/"
                  hash="contatti"
                  onClick={() => {
                    setIsOpen(false);
                    handleAnchorClick("contatti");
                  }}
                  className="neon-border mt-2 inline-flex justify-center rounded-full px-4 py-3 text-xs font-semibold tracking-widest text-foreground uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  Iscriviti
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>
  );
}
