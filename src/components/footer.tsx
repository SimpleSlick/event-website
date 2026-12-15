import { ArrowUp } from "lucide-react";
import { navLinks, site } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-coal/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-14 text-center md:px-8">
        <a href="#home" className="flex flex-col items-center gap-4">
          <span className="animate-float grid h-14 w-14 place-items-center rounded-2xl border border-line bg-night font-display text-3xl text-gold">
            T
          </span>
          <span className="font-display text-3xl tracking-[0.2em] text-cream">
            TECHMANIA <span className="text-gold-deep">4.0</span>
          </span>
        </a>

        <p className="mt-3 text-xs tracking-[0.35em] text-muted">
          {site.tagline.toUpperCase()}
        </p>

        <nav
          aria-label="Footer"
          className="mt-8 flex flex-wrap justify-center gap-x-7 gap-y-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-cream/80 transition hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-10 h-px w-full max-w-md bg-gradient-to-r from-transparent via-gold-deep/60 to-transparent" />

        <p className="mt-8 text-sm text-muted">
          {site.department}
          <br />
          {site.college}
        </p>

        <p className="mt-4 text-xs text-muted/80">
          © {year} TechMania 4.0 · {site.editionLabel}
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="mt-8 grid h-11 w-11 place-items-center rounded-full border border-line bg-night text-gold transition hover:-translate-y-1 hover:border-gold-deep active:scale-95"
        >
          <ArrowUp size={19} />
        </a>
      </div>
    </footer>
  );
}