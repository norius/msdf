import { Link } from "@tanstack/react-router";
import { MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import { BUSINESS } from "@/lib/business";

const focusRingClass =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card/40 py-12 text-center text-xs text-muted-foreground">
      <div className="mx-auto max-w-6xl px-5 flex flex-col items-center gap-6">
        {/* Brand */}
        <Link
          to="/"
          className={`hover:opacity-90 transition-opacity inline-flex flex-col items-center ${focusRingClass}`}
        >
          <p className="display-title text-2xl text-foreground">MS DANCE FACTORY</p>
          <p className="neon-text font-signature text-lg italic -mt-1">{BUSINESS.director}</p>
        </Link>

        {/* Quick Links */}
        <nav
          aria-label="Menu secondario"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium"
        >
          <Link to="/" className={`hover:text-foreground transition-colors ${focusRingClass}`}>
            Home
          </Link>
          <Link to="/about" className={`hover:text-foreground transition-colors ${focusRingClass}`}>
            Chi Siamo
          </Link>
          <Link
            to="/about"
            hash="staff"
            className={`hover:text-foreground transition-colors ${focusRingClass}`}
          >
            Docenti
          </Link>
          <Link
            to="/accademia"
            className={`hover:text-foreground transition-colors ${focusRingClass}`}
          >
            Academy Casting
          </Link>
          <Link to="/shop" className={`hover:text-foreground transition-colors ${focusRingClass}`}>
            Official Shop
          </Link>
          <Link
            to="/privacy"
            className={`text-foreground/90 hover:text-primary transition-colors inline-flex items-center gap-1 font-semibold ${focusRingClass}`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Privacy & Cookie Policy
          </Link>
        </nav>

        {/* Dati Fiscali e Sede (Art. 35 D.P.R. 633/1972) */}
        <div className="max-w-2xl space-y-1.5 border-t border-border/60 pt-6 text-xs leading-relaxed text-foreground/80">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-semibold text-foreground">{BUSINESS.name}</span>
            <span aria-hidden="true">•</span>
            <span>
              Partita IVA:{" "}
              <strong className="font-mono text-foreground tracking-wider">
                {BUSINESS.vatNumber}
              </strong>
            </span>
            <span aria-hidden="true">•</span>
            <span>
              Codice Fiscale:{" "}
              <strong className="font-mono text-foreground tracking-wider">
                {BUSINESS.taxCode}
              </strong>
            </span>
          </p>

          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
              Sede: {BUSINESS.address.full}
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
              <a
                href={BUSINESS.phoneHref}
                className={`hover:underline text-foreground/90 ${focusRingClass}`}
              >
                {BUSINESS.phone}
              </a>
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
              <a
                href={BUSINESS.emailHref}
                className={`hover:underline text-foreground/90 ${focusRingClass}`}
              >
                {BUSINESS.email}
              </a>
            </span>
          </p>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {BUSINESS.name} — Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}
