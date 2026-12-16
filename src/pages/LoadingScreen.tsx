import { useEffect, useMemo, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Butterfly from "../components/Butterfly";
import FlyingButterfly from "../components/FlyingButterFly";

const EASE = [0.22, 1, 0.36, 1] as const;

// FIX: dust must OUTLIVE the fade, so they fade TOGETHER
// fade starts at 1800, lasts 1400 -> ends at 3200
// so dust must also last 3200, not 2000
const DUST_DURATION = 3.2;
const WIPE_AT = 1800;
const CURTAIN_DURATION = 1.4;
const DONE_AT = WIPE_AT + CURTAIN_DURATION * 1000; // 3200 = same as dust end

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"loading" | "outro" | "fade">("loading");
  const [wiping, setWiping] = useState(false);
  const [outroStarted, setOutroStarted] = useState(false); // FIX: own flag, never flips back
  const exiting = phase !== "loading";
  const timeStarted = useRef(false);

  const drifters = useMemo(
    () =>
      [...Array(14)].map((_, i) => ({
        id: `d${i}`,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 6 + Math.random() * 7,
        delay: Math.random() * 4,
        dx: (Math.random() - 0.5) * 280,
        dy: (Math.random() - 0.5) * 280,
        opacity: 0.4 + Math.random() * 0.4,
      })),
    [],
  );

  const twinkles = useMemo(
    () =>
      [...Array(10)].map((_, i) => ({
        id: `t${i}`,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1.5 + Math.random() * 2.5,
        duration: 1.6 + Math.random() * 2.4,
        delay: Math.random() * 3,
      })),
    [],
  );

  const outro = useMemo(
    () =>
      [...Array(55)].map((_, i) => {
        const startX = 2 + Math.random() * 96;
        return {
          id: `o-b${i}`,
          startX,
          startY: 102,
          amp: 0,
          rise: 1050 + Math.random() * 300,
          size: 6 + Math.random() * 8,
          duration: DUST_DURATION,
          delay: (startX / 100) * 0.5,
        };
      }),
    [],
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 25) {
          clearInterval(interval);
          return 25;
        }
        return prev + 1;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (count === 24 && phase === "loading") {
      setPhase("outro");
      setOutroStarted(true); // triggers dust ONCE, never changes again
    }
  }, [count, phase]);

  useEffect(() => {
    if (count === 25 && !timeStarted.current) {
      timeStarted.current = true;
      setPhase("fade");
      const wipeTimer = setTimeout(() => setWiping(true), WIPE_AT);
      const doneTimer = setTimeout(onDone, DONE_AT);
      return () => {
        clearTimeout(wipeTimer);
        clearTimeout(doneTimer);
      };
    }
  }, [count, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: wiping ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: wiping ? CURTAIN_DURATION : 0.4, ease: EASE }}
    >
      {/* Mist: same duration as dust, fades WITH it */}
      <motion.div
        className="absolute left-0 right-0 bottom-0 z-10 pointer-events-none"
        style={{
          height: "100%",
          background:
            "linear-gradient(to top, rgba(232,201,122,0.35), rgba(232,201,122,0.08) 60%, transparent)",
          transformOrigin: "bottom",
        }}
        initial={{ opacity: 0, scaleY: 0.2 }}
        animate={
          outroStarted
            ? { opacity: [0, 0.8, 0.4, 0], scaleY: [0.2, 1, 1, 1] }
            : { opacity: 0, scaleY: 0.2 }
        }
        transition={{
          duration: DUST_DURATION,
          ease: [0.16, 1, 0.3, 1],
          times: [0, 0.3, 0.7, 1],
        }}
      />

      {outro.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.startX}%`,
            top: `${p.startY}%`,
            width: p.size,
            height: p.size,
            zIndex: 30,
            background: "#FFF8DC",
            boxShadow: `0 0 ${p.size * 2}px rgba(232,201,122,0.9)`,
            willChange: "transform, opacity",
          }}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.5 }}
          animate={
            !outroStarted
              ? { x: 0, y: 0, opacity: 0, scale: 0.5 }
              : {
                  x: 0,
                  // rise + fade in ONE motion, same keyframes
                  y: [
                    0,
                    -p.rise * 0.25,
                    -p.rise * 0.5,
                    -p.rise * 0.75,
                    -p.rise,
                  ],
                  opacity: [0, 1, 0.85, 0.45, 0],
                  scale: [0.5, 1, 0.95, 0.85, 0.7],
                }
          }
          transition={{
            duration: p.duration,
            delay: outroStarted ? p.delay : 0,
            ease: "linear",
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <FlyingButterfly
          size={190}
          duration={11}
          delay={0}
          opacity={1}
          seed={1}
        />
        <FlyingButterfly
          size={140}
          duration={14}
          delay={1.2}
          opacity={0.9}
          seed={2}
        />
        <FlyingButterfly
          size={165}
          duration={12}
          delay={0.5}
          opacity={0.95}
          seed={3}
        />
        <FlyingButterfly
          size={115}
          duration={17}
          delay={2.8}
          opacity={0.8}
          seed={4}
        />
        <FlyingButterfly
          size={205}
          duration={10}
          delay={0.2}
          opacity={1}
          seed={5}
        />
        <FlyingButterfly
          size={95}
          duration={19}
          delay={3.5}
          opacity={0.75}
          seed={6}
        />
        <FlyingButterfly
          size={150}
          duration={13}
          delay={1.8}
          opacity={0.9}
          seed={7}
        />
        <FlyingButterfly
          size={125}
          duration={15}
          delay={4.2}
          opacity={0.85}
          seed={8}
        />
        <FlyingButterfly
          size={175}
          duration={11.5}
          delay={0.9}
          opacity={0.95}
          seed={9}
        />
        <FlyingButterfly
          size={105}
          duration={18}
          delay={2.2}
          opacity={0.8}
          seed={10}
        />
        <FlyingButterfly
          size={155}
          duration={12.5}
          delay={5}
          opacity={0.9}
          seed={11}
        />
        <FlyingButterfly
          size={135}
          duration={16}
          delay={1.5}
          opacity={0.85}
          seed={12}
        />
      </motion.div>

      <motion.div
        className="absolute inset-0"
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {drifters.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              background: "#FFF3D6",
              boxShadow: "0 0 8px 1px rgba(232,201,122,0.8)",
            }}
            animate={{
              x: [0, p.dx, p.dx * -0.6, 0],
              y: [0, p.dy, p.dy * -0.4, 0],
              opacity: [0, p.opacity, p.opacity * 0.4, 0],
              scale: [0.6, 1.3, 0.8, 0.6],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
        {twinkles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              background: "#FFE9A8",
              boxShadow: "0 0 8px 1px rgba(255,233,168,0.7)",
            }}
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1.4, 0.5] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      <motion.div
        className="relative z-20 flex flex-col items-center"
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Butterfly size={340} duration={7} flapDuration={0.7} />
        <div style={{ marginTop: 8, textAlign: "center" }}>
          <AnimatePresence mode="popLayout">
            <motion.div
              key={count}
              initial={{ opacity: 0, y: 24, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 1.08 }}
              transition={{ duration: 0.3 }}
              className="loading-number"
            >
              {count}
            </motion.div>
          </AnimatePresence>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="loading-label"
          >
            Years of IT Department
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="loading-college"
          >
            Bhavan's College (Autonomous)
          </motion.p>
        </div>
      </motion.div>

      <div
        className="loading-bar-wrap"
        style={{ position: "relative", overflow: "visible" }}
      >
        <motion.div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #3A2A00, #E8C97A, #FFF3D6)",
            boxShadow: exiting ? "0 0 16px 3px rgba(232,201,122,0.8)" : "none",
          }}
          animate={{ width: `${(count / 25) * 100}%`, opacity: 1 }}
          transition={{ duration: 0.3, ease: EASE }}
        />
        {exiting && (
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.95), transparent)",
            }}
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.2, ease: EASE }}
          />
        )}
      </div>
    </motion.div>
  );
}
