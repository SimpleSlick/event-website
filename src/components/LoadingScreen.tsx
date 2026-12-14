import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Butterfly from "./Butterfly";

export default function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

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
    if (count === 100) {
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
      {[...Array(18)].map((_, i) => (
        <span
          key={i}
          className="absolute w-[3px] h-[3px] rounded-full bg-[#E8C97A]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float-dust ${4 + Math.random() * 4}s linear infinite`,
            animationDelay: `${Math.random() * 3}s`,
            opacity: 0.6,
          }}
        />
      ))}

      <Butterfly />

      {/* Counter */}
      <div className="mt-8 text-center">
        <AnimatePresence mode="popLayout">
            <motion.div
            key={count}
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.05 }}
            transition={{ duration: 0.25 }}
            className="font-serif-elegant italic leading-none text-[110px] md:text-[150px] gold-text"
            >
                {count}
            </motion.div>
        </AnimatePresence>

        <motion.p
        initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={{ opacity: 1, letterSpacing: "0.45em" }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="mt-2 text-[11px] md:text-[13px] tracking-[0.45em] text-[#E8C97A]/90 uppercase pl-2"
        >
            Years of IT Department
        </motion.p>

                <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-3 font-serif-elegant italic text-[15px] md:text-lg text-white/50"
        >
          Bhavan's College (Autonomous)
        </motion.p>
      </div>

       <div className="absolute bottom-12 w-[180px] h-px bg-white/10 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#3A2A00] via-[#E8C97A] to-[#FFF3D6]"
          animate={{ width: `${(count / 25) * 100}%` }}
          transition={{ ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
}
