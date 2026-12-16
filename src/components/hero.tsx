import { motion } from "framer-motion";
import HeroButterfly from "./HeroButterFy";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black flex items-center">
      {/* soft center glow, behind everything */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "70vmin",
          height: "70vmin",
          background: "radial-gradient(circle, rgba(232,201,122,0.18) 0%, transparent 68%)",
          filter: "blur(24px)",
        }}
      />

{/* TEXT - left half */}
<div className="relative z-20 pl-[8%] pr-4 max-w-[760px] w-full">
  {/* ===== TechMania 4.0 ===== */}
<div className="relative mb-2">
  <div
    className="absolute inset-0 blur-2xl opacity-50 pointer-events-none"
    style={{
      background:
        "radial-gradient(ellipse, rgba(255,255,255,0.28) 0%, rgba(255,240,200,0.14) 45%, transparent 70%)",
    }}
  />

  <motion.h1
    className="relative leading-none"
    style={{
      fontFamily: "'Pinyon Script', cursive",
      fontWeight: 400,
      background:
        "linear-gradient(180deg, #FFFFFF 0%, #FFFDF5 40%, #FFF3CF 70%, #FFE9B8 100%)",
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
      filter: "drop-shadow(0 0 16px rgba(255,255,255,0.35)) drop-shadow(0 0 30px rgba(255,230,160,0.22))",
      // <-- THIS makes them sit side-by-side
      display: "flex",
      alignItems: "flex-end",
      gap: "0.4em",
      flexWrap: "wrap",
    }}
    initial={{ opacity: 0, y: 28, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
  >
    {/* TechMania - left, with spaced letters */}
    <span
      style={{
        fontSize: "clamp(2.8rem, 5.5vw, 4.6rem)",
        letterSpacing: "0.08em", // <-- more spacing between characters
        transform: "rotate(-2deg)",
        whiteSpace: "nowrap",
      }}
    >
      TechMania
    </span>

    {/* 4.0 - RIGHT side, bigger, with spaced letters */}
    <span
      style={{
        fontSize: "clamp(3.4rem, 6.8vw, 5.6rem)", // <-- still bigger than TechMania
        letterSpacing: "0.18em", // <-- extra spacing for 4 . 0
        lineHeight: 1,
        paddingBottom: "0.08em",
        whiteSpace: "nowrap",
      }}
    >
      4.0
    </span>
  </motion.h1>

  <motion.div
    className="relative mt-3 h- w-[72%] origin-left"
    style={{
      background:
        "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), rgba(255,230,160,0.5), transparent)",
    }}
    initial={{ scaleX: 0 }}
    animate={{ scaleX: 1 }}
    transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
  />
</div>

  <motion.h1
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    className="text-[#E8C97A] tracking-[0.35em] text-sm md:text-base font-light"
  >
    25 YEARS OF IT DEPARTMENT
  </motion.h1>
  <motion.p
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.3 }}
    className="text-white/60 italic mt-3"
  >
    Bhavan's College (Autonomous)
  </motion.p>
</div>

      {/* ONE BUTTERFLY - right-center, bigger, moves in place */}
      <HeroButterfly size={580} />
    </section>
  );
}