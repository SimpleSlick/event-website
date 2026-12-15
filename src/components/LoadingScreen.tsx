import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Butterfly from "./Butterfly";
import FlyingButterfly from "./FlyingButterFly";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  // 2. DRIFTING PARTICLES - random direction
  const drifters = useMemo(
    () =>
      [...Array(32)].map((_, i) => ({
        id: `d${i}`,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 5,
        duration: 5 + Math.random() * 8,
        delay: Math.random() * 4,
        dx: (Math.random() - 0.5) * 320,
        dy: (Math.random() - 0.5) * 320,
        opacity: 0.5 + Math.random() * 0.5,
      })),
    [],
  );

  // 3. TWINKLING STARS - blink in place
  const twinkles = useMemo(
    () =>
      [...Array(26)].map((_, i) => ({
        id: `t${i}`,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1.5 + Math.random() * 2.5,
        duration: 1.2 + Math.random() * 2.5,
        delay: Math.random() * 3,
      })),
    [],
  );

  // 4. RISING SPARKS - slow float up with sway
  const sparks = useMemo(
    () =>
      [...Array(14)].map((_, i) => ({
        id: `s${i}`,
        left: 10 + Math.random() * 80,
        top: 90 + Math.random() * 10,
        size: 3 + Math.random() * 3,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 5,
        sway: (Math.random() - 0.5) * 120,
      })),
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
    if (count === 25) {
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
<FlyingButterfly size={190} duration={11} delay={0} opacity={1} seed={1} />
<FlyingButterfly size={140} duration={14} delay={1.2} opacity={0.9} seed={2} />
<FlyingButterfly size={165} duration={12} delay={0.5} opacity={0.95} seed={3} />
<FlyingButterfly size={115} duration={17} delay={2.8} opacity={0.8} seed={4} />
<FlyingButterfly size={205} duration={10} delay={0.2} opacity={1} seed={5} />
<FlyingButterfly size={95} duration={19} delay={3.5} opacity={0.75} seed={6} />
<FlyingButterfly size={150} duration={13} delay={1.8} opacity={0.9} seed={7} />
<FlyingButterfly size={125} duration={15} delay={4.2} opacity={0.85} seed={8} />
<FlyingButterfly size={175} duration={11.5} delay={0.9} opacity={0.95} seed={9} />
<FlyingButterfly size={105} duration={18} delay={2.2} opacity={0.8} seed={10} />
<FlyingButterfly size={155} duration={12.5} delay={5} opacity={0.9} seed={11} />
<FlyingButterfly size={135} duration={16} delay={1.5} opacity={0.85} seed={12} />

      {/* DRIFTERS */}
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
            boxShadow: "0 0 10px 2px rgba(232,201,122,0.9)",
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

      {/* TWINKLES */}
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
            boxShadow: "0 0 12px 3px rgba(255,233,168,0.8)",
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

      {/* RISING SPARKS */}
      {sparks.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: "#E8C97A",
            boxShadow: "0 0 14px 3px rgba(232,201,122,0.9)",
          }}
          animate={{
            y: [0, -window.innerHeight * 0.9],
            x: [0, p.sway, -p.sway * 0.5, 0],
            opacity: [0, 1, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* MAIN CENTER CONTENT */}
      <div className="relative z-20 flex flex-col items-center">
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
      </div>

      <div className="loading-bar-wrap">
        <motion.div
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #3A2A00, #E8C97A, #FFF3D6)",
          }}
          animate={{ width: `${(count / 25) * 100}%` }}
        />
      </div>
    </motion.div>
  );
}
