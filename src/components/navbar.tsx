import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "../data/site";
import { motion } from "framer-motion";

const glassStyle = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(20,16,8,0.32) 55%, rgba(10,8,4,0.38) 100%)",
  backdropFilter: "blur(28px) saturate(140%)",
  WebkitBackdropFilter: "blur(28px) saturate(140%)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.18), 0 8px 32px -8px rgba(0,0,0,0.45)",
} as const;

const cursive = { fontFamily: "'Pinyon Script', cursive" } as const;

export default function Navbar({ show = true }: { show?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -110, opacity: 0 }}
      animate={show ? { y: 0, opacity: 1 } : { y: -110, opacity: 0 }}
      transition={{
        duration: 0.9,
        delay: show ? 0.15 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ pointerEvents: show ? "auto" : "none" }}
      className="fixed inset-x-3 top-4 z-50 mx-auto max-w-6xl md:inset-x-6 md:top-5"
    >
      <nav
        style={glassStyle}
        // taller + rounded rectangle close to oval, not full pill
        className="flex h-20 items-center justify-between rounded-[1.75rem] py-2 pr-3 pl-5 md:pl-6"
      >
        {/* Logo */}
        <a href="#home" className="flex shrink-0 items-center gap-3">
          <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/20 bg-white/10">
            <span
              style={{
                ...cursive,
                fontSize: 32,
                lineHeight: 1,
                transform: "translate(-8.5px, 4.3px)",
              }}
              className="text-[#E8C97A]"
            >
              T
            </span>
          </span>
          <span className="flex flex-col justify-center">
            <span
              style={{ ...cursive, fontSize: 34, lineHeight: 1.15 }}
              className="whitespace-nowrap text-[#FFF3D6]"
            >
              TechMania <span className="text-[#E8C97A]">4.0</span>
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks
            .filter((l) => l.label !== "Register")
            .map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-xl px-4 py-2.5 text-sm text-white/75 transition hover:bg-white/10 hover:text-[#FFF3D6]"
              >
                {link.label}
                <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-[#E8C97A] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}

          <a
            href="#register"
            className="ml-2 rounded-[1.15rem] bg-gradient-to-r from-[#FFD97A] to-[#D9A441] px-6 py-3 text-sm font-semibold text-black shadow-[0_4px_20px_rgba(217,164,65,0.35)] transition hover:brightness-110 active:scale-95"
          >
            Register
          </a>
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setIsOpen((o) => !o)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/10 text-[#E8C97A] transition active:scale-95 md:hidden"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        style={glassStyle}
        className={`mt-3 overflow-hidden rounded-[1.75rem] transition-all duration-300 md:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <div className="flex flex-col p-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`rounded-2xl px-5 py-3 font-display text-xl transition hover:bg-white/10 ${
                link.label === "Register"
                  ? "mt-2 bg-gradient-to-r from-[#FFD97A] to-[#D9A441] text-center font-semibold text-black"
                  : "text-[#FFF3D6]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </motion.header>
  );
}
