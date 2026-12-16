import { motion } from "framer-motion";

type Props = {
  size?: number;
  duration?: number;
  delay?: number;
  opacity?: number;
  flapDuration?: number;
};

export default function Butterfly({
  size = 340,
  duration = 7,
  delay = 0,
  opacity = 1,
  flapDuration = 0.7,
}: Props) {
  return (
    <motion.div
      style={{ width: size, height: size, opacity }}
      className="relative shrink-0"
      animate={{
        y: [0, -32, 8, -22, 12, -8, 0],
        x: [0, 28, -22, 18, -30, 10, 0],
        rotate: [0, -8, 6, -5, 7, -3, 0],
        scale: [1, 1.06, 0.98, 1.05, 1, 1.02, 1],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.div
        className="absolute rounded-full"
        style={{
          inset: "-30%",
          background: "rgba(232,201,122,0.3)",
          filter: "blur(70px)",
        }}
        animate={{ scale: [1, 1.25, 1.1, 1.35, 1], opacity: [0.5, 0.9, 0.6, 1, 0.5] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.img
        src="/src/assets/titli.png"
        alt="Butterfly"
        className="relative z-10 w-full h-full object-contain"
        style={{ filter: "drop-shadow(0 0 25px rgba(232,201,122,0.5))" }}
        animate={{
          scaleX: [1, 0.55, 1, 0.7, 1],
          scaleY: [1, 1.04, 1, 0.96, 1],
          rotate: [0, -2, 2, -1, 0],
        }}
        transition={{ duration: flapDuration, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.div>
  );
}