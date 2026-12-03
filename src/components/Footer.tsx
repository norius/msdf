import { Link } from "@tanstack/react-router";
import { MapPin, Mail, ShieldCheck } from "lucide-react";
import { SITE_INFO } from "@/lib/site-info";
import { openConsentSettings } from "@/lib/cookie-consent";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-card/40 py-12 text-center text-xs text-muted-foreground">
      <div className="mx-auto max-w-6xl px-5 flex flex-col items-center gap-6">
        {/* Brand */}
        <Link
          to="/"
          className="hover:opacity-90 transition-opacity inline-flex flex-col items-center"
        >
          <p className="display-title text-2xl text-foreground">MS DANCE FACTORY</p>
          <p className="neon-text font-signature text-lg italic -mt-1">Marco Stra</p>
        </Link>

        {/* Quick Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium">
          <Link to="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <Link to="/about" className="hover:text-foreground transition-colors">
            Chi Siamo
          </Link>
          <Link to="/about" hash="staff" className="hover:text-foreground transition-colors">
            Docenti
          </Link>
          <Link to="/accademia" className="hover:text-foreground transition-colors">
            Academy Casting
          </Link>
          <Link to="/shop" className="hover:text-foreground transition-colors">
            Official Shop
          </Link>
          <Link
            to="/privacy"
            className="text-foreground/90 hover:text-primary transition-colors inline-flex items-center gap-1 font-semibold"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Privacy & Cookie Policy
          </Link>
          <button
            id="cookie-preferences"
            type="button"
            onClick={openConsentSettings}
            className="min-h-11 rounded-full border border-border px-4 py-2 font-semibold text-foreground transition-colors hover:bg-secondary cursor-pointer"
          >
            Preferenze cookie
          </button>
        </nav>

        {/* La qualifica di sede legale va confermata dal titolare. */}
        <div className="max-w-2xl space-y-1.5 border-t border-border/60 pt-6 text-xs leading-relaxed text-foreground/80">
          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-semibold text-foreground/90">{SITE_INFO.name}</span>
            <span>•</span>
            <span>
              Partita IVA:{" "}
              <strong className="font-mono text-foreground/90 tracking-wider">
                {SITE_INFO.taxId}
              </strong>
            </span>
            <span>•</span>
            <span>
              Codice Fiscale:{" "}
              <strong className="font-mono text-foreground/90 tracking-wider">
                {SITE_INFO.taxId}
              </strong>
            </span>
          </p>

          <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3 text-primary shrink-0" />
              Sede: {SITE_INFO.address}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3 w-3 text-primary shrink-0" />
              <a href={`mailto:${SITE_INFO.email}`} className="hover:underline text-foreground/80">
                {SITE_INFO.email}
              </a>
            </span>
          </p>
        </div>

        {/* Copyright */}
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} MS Dance Factory — Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}
