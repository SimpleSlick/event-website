import { motion } from "framer-motion";

export default function Butterfly() {
  return (
    <motion.div
      className="relative w-[140px] h-[140px] md:w-[180px] md:h-[180px]"
      animate={{
        y: [0, -18, 0, -12, 0],
        x: [0, 12, -8, 6, 0],
        rotate: [0, -4, 3, -2, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeOut",
      }}
    >
      <motion.img
        src="/src/assets/butterfly.png"
        alt="Butterfly"
        className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(232,201,122,0.5)]"
        animate={{ scaleX: [1, 0.72, 1, 0.82, 1] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div 
      className="absolute inset-0 -z-10 rounded-full bg-[#E8C97A]/20 blur-[40px]"
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.4, 0.8, 0.4],
      }}
      transition={{
        duration: 3,
        repeat: Infinity
      }}
      />
    </motion.div>
  );
}
