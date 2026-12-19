import { useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import heroButterflyImg from "../assets/herobutterfly.png";

const CYCLE = 9; // butterfly flap loop (s)
const FLAP_END = 0.2; // fraction of cycle where wings finish re-opening
const RIPPLE_START = CYCLE * FLAP_END - 0.2;
const RIPPLE_DUR = 20; // how long one ripple travels (s)

const SETS = Math.ceil(RIPPLE_DUR / CYCLE);
const SET_PERIOD = SETS * CYCLE;

type Ease = [number, number, number, number];
const PUNCH: Ease = [0.1, 0.8, 0.25, 1]; // fast launch, long graceful slowdown
const SOFT: Ease = [0.3, 0.6, 0.4, 1]; // slower trailing echoes

const loopTiming = (
  lag: number,
  offset: number,
  ease: any,
  dur = RIPPLE_DUR,
) => ({
  delay: RIPPLE_START + offset + lag,
  duration: dur,
  repeat: Infinity,
  repeatDelay: SET_PERIOD - dur,
  ease,
});

type WaveProps = {
  size: number;
  offset: number;
  lag?: number;
  startScale?: number;
  maxScale: number;
  peak: number;
  background: string;
  boxShadow?: string;
  blur?: number;
  ease?: Ease;
  wobble?: boolean; // organic, slightly uneven ring like real water
};

function Wave({
  size,
  offset,
  lag = 0,
  startScale = 0.2,
  maxScale,
  peak,
  background,
  boxShadow,
  blur = 0,
  ease = PUNCH,
  wobble = false,
}: WaveProps) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        left: "50%",
        top: "50%",
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        background,
        boxShadow,
        filter: blur ? `blur(${blur}px)` : undefined,
        willChange: "transform, opacity",
        transform: "translateZ(0)",
      }}
      initial={{ scale: startScale, opacity: 0 }}
      animate={{
        scale: [startScale, maxScale],
        opacity: [0, peak, peak * 0.45, 0],
        ...(wobble
          ? { scaleY: [1, 0.93, 1.04, 0.97, 1], rotate: [0, 6, -4, 8] }
          : {}),
      }}
      transition={{
        scale: loopTiming(lag, offset, ease),
        opacity: {
          ...loopTiming(lag, offset, "linear"),
          times: [0, 0.07, 0.5, 1],
        },
        scaleY: {
          ...loopTiming(lag, offset, "easeInOut"),
          times: [0, 0.25, 0.5, 0.75, 1],
        },
        rotate: { ...loopTiming(lag, offset, "easeInOut") },
      }}
    />
  );
}

type Spark = {
  id: number;
  dist: number;
  spin: number;
  s: number;
  pink: boolean;
};

// One full ripple launched by one flap
function RippleSet({
  R,
  offset,
  sparks,
}: {
  R: number;
  offset: number;
  sparks: Spark[];
}) {
  return (
    <>
      {/* wide soft wash */}
      <Wave
        size={R}
        offset={offset}
        maxScale={2.4}
        peak={0.45}
        blur={14}
        ease={SOFT}
        background="radial-gradient(circle, rgba(255,225,150,0.3) 0%, rgba(255,200,140,0.14) 45%, transparent 70%)"
      />

      {/* LEADING SHOCK: white-hot, fast, wobbly */}
      <Wave
        size={R}
        offset={offset}
        maxScale={2.5}
        peak={1}
        blur={2}
        wobble
        background="radial-gradient(circle, transparent 58%, rgba(255,210,110,0.4) 63%, rgba(255,252,235,1) 68%, rgba(255,215,120,0.5) 73%, transparent 80%)"
        boxShadow="0 0 40px 6px rgba(255,215,130,0.3)"
      />

      {/* thin crisp line riding the front */}
      <Wave
        size={R}
        offset={offset}
        lag={0.05}
        maxScale={2.6}
        peak={0.6}
        background="radial-gradient(circle, transparent 68%, rgba(255,245,200,0.95) 69.2%, transparent 70.6%)"
      />

      {/* gold echo */}
      <Wave
        size={R}
        offset={offset}
        lag={0.6}
        maxScale={2.1}
        peak={0.65}
        blur={3}
        ease={SOFT}
        wobble
        background="radial-gradient(circle, transparent 58%, rgba(255,235,170,0.85) 68%, rgba(232,201,122,0.3) 75%, transparent 82%)"
      />

      {/* rose echo, picks up the pink in the wings */}
      <Wave
        size={R}
        offset={offset}
        lag={1.3}
        maxScale={1.9}
        peak={0.5}
        blur={5}
        ease={SOFT}
        wobble
        background="radial-gradient(circle, transparent 58%, rgba(255,160,175,0.7) 68%, rgba(255,190,150,0.25) 76%, transparent 84%)"
      />

      {/* sparkles that SPIRAL outward instead of flying straight */}
      {sparks.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: "50%", top: "50%", width: 0, height: 0 }}
          initial={{ rotate: 0 }}
          animate={{ rotate: p.spin }}
          transition={loopTiming(0.1, offset, SOFT)}
        >
          <motion.span
            className="absolute rounded-full"
            style={{
              width: p.s,
              height: p.s,
              marginLeft: -p.s / 2,
              marginTop: -p.s / 2,
              background: p.pink ? "#FFD6DC" : "#FFF8DC",
              boxShadow: p.pink
                ? "0 0 10px 3px rgba(255,170,190,0.9)"
                : "0 0 10px 3px rgba(255,230,150,0.9)",
            }}
            initial={{ x: 0, opacity: 0, scale: 0 }}
            animate={{
              x: [0, p.dist],
              opacity: [0, 1, 0.7, 0],
              scale: [0.3, 1.4, 0.9, 0.2],
            }}
            transition={{
              x: loopTiming(0.1, offset, PUNCH),
              opacity: {
                ...loopTiming(0.1, offset, "linear"),
                times: [0, 0.08, 0.6, 1],
              },
              scale: {
                ...loopTiming(0.1, offset, "linear"),
                times: [0, 0.08, 0.6, 1],
              },
            }}
          />
        </motion.div>
      ))}
    </>
  );
}

// ===== NEW: comet fireflies that orbit the butterfly =====
const ORBITS = [
  { r: 0.56, dur: 14, s: 4, phase: 0, dir: 1 },
  { r: 0.66, dur: 19, s: 3, phase: 120, dir: -1 },
  { r: 0.5, dur: 11, s: 3.5, phase: 240, dir: 1 },
  { r: 0.74, dur: 25, s: 2.6, phase: 60, dir: -1 },
  { r: 0.6, dur: 16, s: 3.2, phase: 300, dir: 1 },
];
const TAIL = [0, 4, 8, 12, 16]; // degrees behind the head

function Firefly({
  size,
  o,
  i,
}: {
  size: number;
  o: (typeof ORBITS)[number];
  i: number;
}) {
  const radius = size * o.r;
  return (
    <motion.div
      className="absolute inset-0"
      initial={{ rotate: o.phase }}
      animate={{ rotate: o.phase + 360 * o.dir }}
      transition={{ duration: o.dur, repeat: Infinity, ease: "linear" }}
    >
      {TAIL.map((deg) => (
        <div
          key={deg}
          className="absolute inset-0"
          style={{ transform: `rotate(${-deg * o.dir}deg)` }}
        >
          <motion.span
            className="absolute rounded-full"
            style={{
              left: "50%",
              top: `calc(50% - ${radius}px)`,
              width: o.s * (1 - deg / 28),
              height: o.s * (1 - deg / 28),
              marginLeft: -o.s / 2,
              marginTop: -o.s / 2,
              background: i % 2 ? "#FFD6DC" : "#FFF3C4",
              boxShadow:
                i % 2
                  ? "0 0 8px 2px rgba(255,170,190,0.8)"
                  : "0 0 8px 2px rgba(255,225,140,0.85)",
            }}
            animate={{
              opacity: [
                (1 - deg / 20) * 0.35,
                1 - deg / 20,
                (1 - deg / 20) * 0.35,
              ],
            }}
            transition={{
              duration: 2.2 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      ))}
    </motion.div>
  );
}

export default function HeroButterfly({ size = 620 }: { size?: number }) {
  const R = size * 1.3;

  const dust = useMemo(
    () =>
      [...Array(18)].map((_, i) => ({
        id: i,
        left: 22 + Math.random() * 56,
        top: 28 + Math.random() * 52,
        s: 2 + Math.random() * 3,
        drift: (Math.random() - 0.5) * 36,
        rise: 45 + Math.random() * 55,
        dur: 4.2 + Math.random() * 2.6,
        delay: Math.random() * 5,
      })),
    [],
  );

  const sparks = useMemo<Spark[]>(
    () =>
      [...Array(12)].map((_, i) => ({
        id: i,
        dist: 340 + (i % 4) * 70,
        spin: (i % 2 ? 1 : -1) * (50 + (i % 3) * 25),
        s: 2.5 + (i % 3) * 1.4,
        pink: i % 3 === 0,
      })),
    [],
  );

  const sparkLayers = useMemo(
    () => [...Array(12)].map((_, i) => (i / 12) * 360),
    [],
  );

  // ===== NEW: cursor tilt (smooth spring) =====
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18 });
  const sy = useSpring(my, { stiffness: 55, damping: 18 });
  const tiltY = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const tiltX = useTransform(sy, [-0.5, 0.5], [9, -9]);
  const shiftX = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const shiftY = useTransform(sy, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", onMove, {passive: true});
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="absolute right-[13%] top-1/2 -translate-y-1/2 z-10 pointer-events-none">
      <motion.div
        style={{ width: size, height: size, perspective: 1000 }}
        className="relative shrink-0"
        animate={{
          y: [0, -24, 16, -10, 0],
          x: [0, -32, 28, -16, 0],
          rotate: [0, -4, 3, -2, 0],
        }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* one ripple set per flap, all alive together */}
        {Array.from({ length: SETS }, (_, s) => (
          <div key={s} className="absolute inset-0">
            {sparks.map((p, i) => (
              <div
                key={p.id}
                className="absolute"
                style={{
                  left: "50%",
                  top: "50%",
                  width: 0,
                  height: 0,
                  transform: `rotate(${sparkLayers[i]}deg)`,
                }}
              >
                <RippleSparkOnly p={p} offset={s * CYCLE} />
              </div>
            ))}
            <RippleSet R={R} offset={s * CYCLE} sparks={[]} />
          </div>
        ))}

        {/* FLAP FLASH: a quick starburst of light rays as the wings open */}
        <motion.div
          className="absolute rounded-full"
          style={{
            inset: "-10%",
            background:
              "repeating-conic-gradient(from 0deg, rgba(255,235,170,0.55) 0deg 4deg, transparent 4deg 22deg)",
            WebkitMaskImage:
              "radial-gradient(circle, transparent 18%, #000 38%, transparent 70%)",
            maskImage:
              "radial-gradient(circle, transparent 18%, #000 38%, transparent 70%)",
            willChange: "transform, opacity",
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0.5, 1.15, 1.5],
            rotate: [0, 25],
          }}
          transition={{
            duration: 2.4,
            delay: RIPPLE_START,
            repeat: Infinity,
            repeatDelay: CYCLE - 2.4,
            ease: "easeOut",
          }}
        />

        {/* halo: swells on every flap */}
        <motion.div
          className="absolute rounded-full"
          style={{
            inset: "-16%",
            background:
              "radial-gradient(circle, rgba(255,230,160,0.34) 0%, rgba(232,201,122,0.16) 42%, transparent 68%)",
          }}
          animate={{ opacity: [0.8, 0.8, 1, 0.8], scale: [1, 1, 1.1, 1] }}
          transition={{
            duration: CYCLE,
            repeat: Infinity,
            ease: "easeInOut",
            times: [0, FLAP_END - 0.03, FLAP_END + 0.06, 1],
          }}
        />

        {/* thin gold rings */}
        <motion.div
          className="absolute rounded-full"
          style={{
            inset: "4%",
            border: "1px solid rgba(232,201,122,0.28)",
            borderTopColor: "rgba(255,240,190,0.7)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{ inset: "11%", border: "1px dashed rgba(232,201,122,0.2)" }}
          animate={{ rotate: -360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        />

        {/* NEW: comet fireflies orbiting the butterfly */}
        {ORBITS.map((o, i) => (
          <Firefly key={i} size={size} o={o} i={i} />
        ))}

        {/* gold dust */}
        {dust.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.s,
              height: p.s,
              background: "#FFEFC0",
              boxShadow: "0 0 10px 2px rgba(255,220,140,0.9)",
            }}
            animate={{
              y: [0, -p.rise],
              x: [0, p.drift],
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1, 1.2, 0.6],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}

        {/* NEW: cursor tilt wrapper (leans toward the mouse) */}
        <motion.div
          className="absolute inset-0 z-10"
          style={{
            x: shiftX,
            y: shiftY,
            rotateX: tiltX,
            rotateY: tiltY,
            transformPerspective: 900,
          }}
        >
          {/* butterfly flap: same main flap, plus two small idle flutters after it */}
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "50% 50%" }}
            animate={{
              scaleX: [1, 1, 0.45, 1, 1, 0.82, 1, 0.86, 1, 1],
              scaleY: [1, 1, 1.08, 1, 1, 1.03, 1, 1.03, 1, 1],
              rotateY: [0, 0, 14, 0, 0, -6, 0, 6, 0, 0],
              scale: [1, 1, 0.97, 1.04, 1, 1, 1, 1, 1, 1],
            }}
            transition={{
              duration: CYCLE,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.007, 0.012, FLAP_END, 0.5, 0.56, 0.6, 0.64, 0.68, 1],
            }}
          >
            <img
              src={heroButterflyImg}
              alt="Golden butterfly"
              className="relative z-10 w-full h-full object-contain"
            />

            {/* NEW: light sweep across the wings, clipped to the butterfly's shape */}
            <div
              className="absolute inset-0 z-20 overflow-hidden"
              style={{
                WebkitMaskImage: `url(${heroButterflyImg})`,
                maskImage: `url(${heroButterflyImg})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            >
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  width: "45%",
                  background:
                    "linear-gradient(105deg, transparent 5%, rgba(255,250,230,0.75) 50%, transparent 95%)",
                }}
                initial={{ x: "-120%", opacity: 0 }}
                animate={{ x: ["-120%", "320%"], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 1.6,
                  delay: RIPPLE_START,
                  repeat: Infinity,
                  repeatDelay: CYCLE - 1.6,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

// A single spiralling spark (lives inside a pre-rotated layer)
function RippleSparkOnly({ p, offset }: { p: Spark; offset: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: 0, top: 0, width: 0, height: 0 }}
      initial={{ rotate: 0 }}
      animate={{ rotate: p.spin }}
      transition={loopTiming(0.1, offset, SOFT)}
    >
      <motion.span
        className="absolute rounded-full"
        style={{
          width: p.s,
          height: p.s,
          marginLeft: -p.s / 2,
          marginTop: -p.s / 2,
          background: p.pink
            ? "radial-gradient(circle, #FFD6DC 0%, rgba(255,170,190,0.55) 28%, transparent 70%)"
            : "radial-gradient(circle, #FFF8DC 0%, rgba(255,230,150,0.55) 28%, transparent 70%)",
        }}
        initial={{ x: 0, opacity: 0, scale: 0 }}
        animate={{
          x: [0, p.dist],
          opacity: [0, 1, 0.7, 0],
          scale: [0.3, 1.4, 0.9, 0.2],
        }}
        transition={{
          x: loopTiming(0.1, offset, PUNCH),
          opacity: {
            ...loopTiming(0.1, offset, "linear"),
            times: [0, 0.08, 0.6, 1],
          },
          scale: {
            ...loopTiming(0.1, offset, "linear"),
            times: [0, 0.08, 0.6, 1],
          },
        }}
      />
    </motion.div>
  );
}
