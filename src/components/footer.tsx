import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { navLinks, site } from "../data/site";
import { glassStyle } from "./Glass";

const cursive = { fontFamily: "'Pinyon Script', cursive" } as const;
const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.8, delay, ease: EASE },
});

const DUST = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: 3 + ((i * 61) % 94),
  s: 2 + (i % 3),
  dur: 5 + (i % 5),
  delay: (i % 7) * 0.9,
  drift: i % 2 ? 18 : -18,
}));

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1 }}
      style={{
        ...glassStyle,
        borderLeft: "none",
        borderRight: "none",
        borderBottom: "none",
        borderTop: "1px solid rgba(232,201,122,0.35)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.14), inset 0 60px 90px -40px rgba(217,164,65,0.20)",
      }}
      className="relative mt-16 w-full overflow-hidden"
    >
      {/* breathing glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          background:
            "radial-gradient(700px 320px at 18% 0%, rgba(255,217,122,0.16), transparent 65%), radial-gradient(700px 320px at 85% 100%, rgba(217,164,65,0.13), transparent 65%)",
        }}
      />

      {/* shine sweep */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0"
        style={{
          width: "30%",
          background:
            "linear-gradient(105deg, transparent 5%, rgba(255,250,230,0.08) 50%, transparent 95%)",
          willChange: "transform",
        }}
        initial={{ x: "-140%" }}
        animate={{ x: ["-140%", "460%"] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5, ease: "easeInOut" }}
      />

      {/* rising dust */}
      {DUST.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden
          className="pointer-events-none absolute bottom-4 rounded-full"
          style={{
            left: `${p.left}%`,
            width: p.s,
            height: p.s,
            background: "#FFEFC0",
            boxShadow: "0 0 8px 2px rgba(255,220,140,0.8)",
          }}
          animate={{ y: [0, -220], x: [0, p.drift], opacity: [0, 1, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeOut" }}
        />
      ))}

      {/* main columns */}
      <div
        style={{ maxWidth: 1267 }}
        className="relative mx-auto grid items-start gap-12 px-6 py-14 md:grid-cols-3 md:px-10"
      >
        {/* Brand, left */}
        <motion.div {...fadeUp(0.1)} className="w-full">
          <a href="#home" className="flex items-center gap-4">
            <span className="relative grid shrink-0 place-items-center">
              <motion.span
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                className="absolute rounded-full"
                style={{
                  width: 76,
                  height: 76,
                  border: "1px dashed rgba(232,201,122,0.4)",
                  borderTopColor: "rgba(255,240,190,0.9)",
                }}
              />
              <motion.span
                animate={{ y: [0, -6, 0], rotate: [0, -3, 3, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  ...glassStyle,
                  borderRadius: 18,
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 0 30px rgba(255,217,122,0.24)",
                }}
                className="grid h-14 w-14 place-items-center"
              >
                <span style={{ ...cursive, fontSize: 36, lineHeight: 1 }} className="text-[#E8C97A]">
                  T
                </span>
              </motion.span>
            </span>
            <span style={{ ...cursive, fontSize: 44, lineHeight: 1.1 }} className="text-[#FFF3D6]">
              TechMania <span className="text-[#E8C97A]">4.0</span>
            </span>
          </a>
          <p
            style={{ fontSize: 11, letterSpacing: "0.35em" }}
            className="mt-6 pl-1 text-[#E8C97A]"
          >
            {site.tagline.toUpperCase()}
          </p>
        </motion.div>

        {/* Nav, center */}
        <motion.nav aria-label="Footer" {...fadeUp(0.2)} className="w-full md:pt-3">
          <p style={{ fontSize: 11, letterSpacing: "0.35em" }} className="mb-6 text-white/40">
            EXPLORE
          </p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                {...fadeUp(0.25 + i * 0.06)}
                whileHover={{ x: 5 }}
                className="group relative w-fit text-sm text-white/70 transition-colors hover:text-[#E8C97A]"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-[#E8C97A] transition-transform duration-300 group-hover:scale-x-100" />
              </motion.a>
            ))}
          </div>
        </motion.nav>

        {/* Department, right */}
        <motion.div {...fadeUp(0.3)} className="w-full md:pt-3 md:text-right">
          <p style={{ fontSize: 11, letterSpacing: "0.35em" }} className="mb-6 text-white/40">
            PRESENTED BY
          </p>
          <p className="text-sm leading-relaxed text-white/70">
            {site.department}
            <br />
            {site.college}
          </p>
          <motion.a
            href="#home"
            aria-label="Back to top"
            whileHover={{ y: -5, scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            style={glassStyle}
            className="mt-6 inline-grid h-11 w-11 place-items-center rounded-full text-[#E8C97A]"
          >
            <motion.span
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="grid place-items-center"
            >
              <ArrowUp size={19} />
            </motion.span>
          </motion.a>
        </motion.div>
      </div>

      {/* motto */}
      <div className="relative px-6 pb-12 pt-2 text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {["TRANSFORM", "INNOVATE", "INSPIRE"].map((word, i) => (
            <span key={word} className="flex items-center gap-5">
              <motion.span
                initial={{ opacity: 0, y: 18, letterSpacing: "0.6em" }}
                whileInView={{ opacity: 1, y: 0, letterSpacing: "0.35em" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: i * 0.18, ease: EASE }}
                style={{ fontSize: 15 }}
                className="font-light text-[#FFF3D6]"
              >
                {word}
              </motion.span>
              {i < 2 && <span className="text-[#E8C97A]">✦</span>}
            </span>
          ))}
        </div>
        <motion.p
          {...fadeUp(0.55)}
          style={{ fontSize: 11, letterSpacing: "0.4em" }}
          className="mt-4 text-[#E8C97A]"
        >
          25 YEARS OF IT DEPARTMENT
        </motion.p>
      </div>

      {/* bottom bar */}
      <div className="relative">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: EASE }}
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(232,201,122,0.55), transparent)",
          }}
        />
        <div
          style={{ maxWidth: 1267 }}
          className="mx-auto flex flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-white/40 md:flex-row md:px-10"
        >
          <p>© {year} TechMania 4.0 · All rights reserved</p>
          <p style={{ letterSpacing: "0.25em" }} className="text-[#E8C97A]/70">
            {site.editionLabel.toUpperCase()}
          </p>
        </div>
      </div>
    </motion.footer>
  );
}