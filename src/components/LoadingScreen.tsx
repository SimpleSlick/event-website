import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Butterfly from "./Butterfly";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  // Random particles - generated ONCE, not on every render
  const particles = useMemo(
    () =>
      [...Array(42)].map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 5, // 2px to 7px - much more visible
        duration: 5 + Math.random() * 8,
        delay: Math.random() * 4,
        // random drift in ANY direction
        dx: (Math.random() - 0.5) * 260,
        dy: (Math.random() - 0.5) * 260,
        opacity: 0.5 + Math.random() * 0.5,
      })),
    []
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
    if (count === 25) { // FIXED: was 100, never fired
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
  }, [count, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black overflow-hidden"
      exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* RANDOM FLOWING PARTICLES */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-[#FFF3D6] shadow-[0_0_10px_2px_rgba(232,201,122,0.9)]"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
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

      <Butterfly />

      <div style={{ marginTop: 8, textAlign: "center", position: "relative", zIndex: 10 }}>
  <AnimatePresence mode="popLayout">
    <motion.div
      key={count}
      initial={{ opacity: 0, y: 24, scale: 0.85, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -24, scale: 1.08, filter: "blur(6px)" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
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

<div className="loading-bar-wrap">
  <motion.div
    style={{ height: "100%", background: "linear-gradient(90deg, #3A2A00, #E8C97A, #FFF3D6)" }}
    animate={{ width: `${(count / 25) * 100}%` }}
    transition={{ ease: "easeOut" }}
  />
</div>
    </motion.div>
  );
}