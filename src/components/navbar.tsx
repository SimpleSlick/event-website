import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "../data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-night/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        {/* Logo - left */}
        <a href="#home" className="flex items-center gap-3" aria-label="TechMania 4.0 home">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-coal font-display text-xl text-gold">
            T
          </span>
          <span className="leading-none">
            <span className="block font-display text-xl font-semibold tracking-[0.18em] text-cream">
              TECHMANIA <span className="text-gold-deep">4.0</span>
            </span>
            <span className="mt-1 block text-[10px] tracking-[0.35em] text-muted">
              {site.theme.toUpperCase()}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((link) =>
            link.label === "Register" ? (
              <a
                key={link.href}
                href={link.href}
                className="animate-glow rounded-full bg-gradient-to-r from-gold to-gold-deep px-5 py-2 text-sm font-semibold text-night transition hover:brightness-110"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide text-cream/85 transition hover:text-gold"
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        {/* Hamburger - right, phone only */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-coal/80 text-gold transition active:scale-95 md:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 top-16 bg-black/60 transition-opacity duration-300 md:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile menu panel */}
      <nav
        aria-label="Mobile"
        className={`fixed inset-y-0 right-0 top-16 flex w-[78%] max-w-xs flex-col gap-2 border-l border-line bg-coal/95 px-6 py-8 backdrop-blur-md transition-transform duration-500 md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {navLinks.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setIsOpen(false)}
            className={`rounded-2xl px-4 py-3 font-display text-2xl text-cream transition hover:bg-gold/10 hover:text-gold ${
              isOpen ? "animate-fade-up" : ""
            }`}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            {link.label}
          </a>
        ))}

        <p className="mt-auto px-4 text-xs tracking-[0.3em] text-muted">
          {site.tagline.toUpperCase()}
        </p>
      </nav>
    </header>
  );
}