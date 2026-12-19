import { useEffect, useRef } from "react";
import {
  animate,
  easeInOut,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import type { MotionValue } from "framer-motion";
import HeroButterfly from "./HeroButterFy";
import Countdown from "./countdown";
import { TITLE_FONTS } from "../util/titleStrokes";
import { createTitleRenderer } from "../util/titleRender";

// Pick the lettering:
//   "brush"      Alex Brush: bold brush script, closest to the "Charlotte" reference
//   "vibes"      Great Vibes: finer, more formal calligraphy
//   "parisienne" Parisienne: bouncy, playful script
const TITLE_FONT: keyof typeof TITLE_FONTS = "brush";
const FONT = TITLE_FONTS[TITLE_FONT];
const { w: VB_W, h: VB_H } = FONT.viewBox;

const CYCLE = 9; // seconds per loop, keep in sync with the butterfly

// ---------- handwriting timing (fractions of the loop) ----------
const WRITE_START = 0.04;
const WRITE_END = 0.52; // writing finishes ~4.3s into the loop
const PEN_LIFT = 0.008; // pause between strokes
const FADE_START = 0.88; // title fades out here, then the loop restarts clean
const FADE_END = 0.96;
const PAD = 30; // room around the lettering for its shadow and glow

const totalLen = FONT.pieces.reduce((sum, p) => sum + p.len, 0);
const lifts = FONT.pieces.filter((p) => p.lift).length;
const usable = WRITE_END - WRITE_START - PEN_LIFT * lifts;

let cursor = WRITE_START;
const TIMING = FONT.pieces.map((p) => {
  if (p.lift) cursor += PEN_LIFT;
  const start = cursor;
  const end = start + (p.len / totalLen) * usable;
  cursor = end;
  return { start, end };
});

// ---------- the handwriting title: drawn on one canvas, driven by the shared clock ----------
function HandwrittenTitle({ progress }: { progress: MotionValue<number> }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const renderer = createTitleRenderer({
      canvas,
      font: FONT,
      timing: TIMING,
      pad: PAD,
      fadeStart: FADE_START,
      fadeEnd: FADE_END,
    });

    const size = () => renderer.resize(wrap.clientWidth, Math.min(window.devicePixelRatio || 1, 2), progress.get());
    size();

    const stop = progress.on("change", renderer.render);
    const ro = new ResizeObserver(size);
    ro.observe(wrap);
    return () => {
      stop();
      ro.disconnect();
    };
  }, [progress]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      style={{ width: "clamp(20rem, 42vw, 38rem)", aspectRatio: `${VB_W} / ${VB_H}` }}
    >
      <h1 className="sr-only">TechMania 4.0</h1>
      <canvas
        ref={canvasRef}
        aria-hidden
        style={{
          position: "absolute",
          left: `${-(PAD / VB_W) * 100}%`,
          top: `${-(PAD / VB_H) * 100}%`,
          width: `${((VB_W + PAD * 2) / VB_W) * 100}%`,
          height: `${((VB_H + PAD * 2) / VB_H) * 100}%`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();

  // ONE clock for the whole title block: 0 to 1 every CYCLE seconds.
  // The writing, glow and underline all read from it, so they can never drift apart.
  const progress = useMotionValue(reduced ? 0.7 : 0);
  useEffect(() => {
    if (reduced) {
      progress.set(0.7); // finished title, no motion
      return;
    }
    const controls = animate(progress, 1, {
      duration: CYCLE,
      ease: "linear",
      repeat: Infinity,
      repeatType: "loop",
    });
    return () => controls.stop();
  }, [reduced, progress]);

  const glowOpacity = useTransform(progress, [0, WRITE_END, FADE_START, 1], [0.25, 1, 1, 0.25]);
  const lineScale = useTransform(progress, [0, WRITE_END - 0.04, WRITE_END + 0.1, 1], [0, 0, 1, 1], {
    ease: easeInOut,
  });
  const lineOpacity = useTransform(
    progress,
    [0, WRITE_END - 0.04, WRITE_END + 0.1, FADE_START, FADE_END, 1],
    [0, 0, 1, 0.7, 0, 0],
  );

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-transparent flex items-center">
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
        <div className="relative mb-4 inline-block">
          {/* soft glow behind the title, brightens while it is being written */}
          <motion.div
            className="absolute -inset-6 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse, rgba(255,240,200,0.26) 0%, transparent 70%)",
              filter: "blur(30px)",
              opacity: glowOpacity,
            }}
          />

          <HandwrittenTitle progress={progress} />

          {/* underline, drawn once the writing is done */}
          <motion.div
            className="relative mt-2 h-[2px] w-[72%] origin-left"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), rgba(255,215,130,0.7), transparent)",
              boxShadow: "0 0 12px rgba(255,230,160,0.6)",
              scaleX: lineScale,
              opacity: lineOpacity,
            }}
          />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-[#E8C97A] tracking-[0.35em] text-sm md:text-xl font-light"
        >
          25 YEARS OF IT DEPARTMENT
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-white/60 italic mt-3"
        >
          Bhavan's College (Autonomous)
        </motion.p>
      </div>

      {/* ONE BUTTERFLY - right-center */}
      <HeroButterfly size={580} />

      {/* COUNTDOWN - bottom center, in your black box */}
      <div className="absolute bottom-[7%] left-1/2 z-30 w-[min(640px,92vw)] -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Countdown compact />
        </motion.div>
      </div>
    </section>
  );
}