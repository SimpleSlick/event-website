import { motion, useReducedMotion } from "framer-motion";
import HeroButterfly from "./HeroButterFy";
import Countdown from "./countdown";
import { TITLE_FONTS } from "../util/titleStrokes";

// Pick the lettering:
//   "brush"      Alex Brush: bold brush script, closest to the "Charlotte" reference
//   "vibes"      Great Vibes: finer, more formal calligraphy
//   "parisienne" Parisienne: bouncy, playful script
const TITLE_FONT: keyof typeof TITLE_FONTS = "brush";
const {
  outline: OUTLINE,
  pieces: PIECES,
  viewBox: TITLE_VIEWBOX,
} = TITLE_FONTS[TITLE_FONT];

const CYCLE = 9; // keep in sync with the butterfly loop (s)

// ---------- handwriting timing ----------
// The pen path is a list of short pieces in writing order. Each piece is revealed in turn, so the
// sharp letter shapes appear exactly where the pen has been. The pen moves at a steady speed and
// pauses briefly each time it lifts to start a new stroke.
const WRITE_START = 0.04; // fraction of the cycle
const WRITE_END = 0.52; // writing finishes ~4.3s into the loop
const PEN_LIFT = 0.008; // pause between strokes

const totalLen = PIECES.reduce((sum, p) => sum + p.len, 0);
const lifts = PIECES.filter((p) => p.lift).length;
const usable = WRITE_END - WRITE_START - PEN_LIFT * lifts;

let cursor = WRITE_START;
const TIMING = PIECES.map((p) => {
  if (p.lift) cursor += PEN_LIFT;
  const start = cursor;
  const end = start + (p.len / totalLen) * usable;
  cursor = end;
  return { start, end };
});

// ---------- the pen: an invisible mask that uncovers the letters as it moves ----------
function PenMask({ w, h }: { w: number; h: number }) {
  return (
    <mask
      id="tm-reveal"
      maskUnits="userSpaceOnUse"
      x={-40}
      y={-40}
      width={w + 80}
      height={h + 80}
    >
      {PIECES.map((p, i) => {
        const { start, end } = TIMING[i];
        return (
          <motion.path
            key={i}
            d={p.d}
            fill="none"
            stroke="#fff"
            strokeWidth={p.w}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 0, 1, 1], opacity: [0, 0, 1, 1] }}
            transition={{
              pathLength: {
                duration: CYCLE,
                repeat: Infinity,
                ease: "linear",
                times: [0, start, end, 1],
              },
              // a round cap shows a dot at pathLength 0, so a piece stays hidden until the pen reaches it
              opacity: {
                duration: CYCLE,
                repeat: Infinity,
                ease: "linear",
                times: [0, start, start + (end - start) * 0.2, 1],
              },
            }}
          />
        );
      })}
    </mask>
  );
}

function HandwrittenTitle() {
  const reduced = !!useReducedMotion();
  const { w, h } = TITLE_VIEWBOX;

  return (
    <div className="relative inline-block">
      <h1 className="sr-only">TechMania 4.0</h1>

      <svg
        aria-hidden
        viewBox={`0 0 ${w} ${h}`}
        style={{
          width: "clamp(20rem, 42vw, 38rem)",
          height: "auto",
          overflow: "visible",
          display: "block",
        }}
      >
        <defs>
          <filter id="tm-glow" x="-10%" y="-60%" width="120%" height="220%">
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
          <filter id="tm-shadow" x="-10%" y="-60%" width="120%" height="220%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
          <linearGradient
            id="tm-face"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="0"
            y2={h}
          >
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FFF6DC" />
            <stop offset="100%" stopColor="#FFE6B0" />
          </linearGradient>
          {!reduced && <PenMask w={w} h={h} />}
        </defs>

        {/* everything below is revealed by the pen */}
        <g mask={reduced ? undefined : "url(#tm-reveal)"}>
          {/* soft ground shadow */}
          <g filter="url(#tm-shadow)">
            <path
              d={OUTLINE}
              fill="#000"
              opacity={0.55}
              transform="translate(5 6)"
            />
          </g>

          {/* thin 3D depth: stepped gold-brown copies behind the face */}
          <path d={OUTLINE} fill="#4A3208" transform="translate(3.4 3.4)" />
          <path d={OUTLINE} fill="#7A5418" transform="translate(2.3 2.3)" />
          <path d={OUTLINE} fill="#B0802E" transform="translate(1.2 1.2)" />

          {/* soft glow */}
          <g filter="url(#tm-glow)">
            <path d={OUTLINE} fill="#FFE3A0" opacity={0.45} />
          </g>

          {/* the sharp cream face */}
          <path d={OUTLINE} fill="url(#tm-face)" />
        </g>
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-transparent flex items-center">
      {/* soft center glow, behind everything */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "70vmin",
          height: "70vmin",
          background:
            "radial-gradient(circle, rgba(232,201,122,0.18) 0%, transparent 68%)",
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
              background:
                "radial-gradient(ellipse, rgba(255,240,200,0.26) 0%, transparent 70%)",
              filter: "blur(30px)",
            }}
            animate={{ opacity: [0.25, 1, 1, 0.25] }}
            transition={{
              duration: CYCLE,
              repeat: Infinity,
              times: [0, WRITE_END, 0.88, 1],
              ease: "easeInOut",
            }}
          />

          {/* fades out at the end of each loop, so the next write-on starts clean */}
          <motion.div
            animate={{ opacity: [1, 1, 0, 0] }}
            transition={{
              duration: CYCLE,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.88, 0.96, 1],
            }}
          >
            <HandwrittenTitle />
          </motion.div>

          {/* underline, drawn once the writing is done */}
          <motion.div
            className="relative mt-2 h-[2px] w-[72%] origin-left"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), rgba(255,215,130,0.7), transparent)",
              boxShadow: "0 0 12px rgba(255,230,160,0.6)",
            }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 0, 1, 1, 1], opacity: [0, 0, 1, 0.7, 0] }}
            transition={{
              duration: CYCLE,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, WRITE_END - 0.04, WRITE_END + 0.1, 0.88, 0.96],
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
