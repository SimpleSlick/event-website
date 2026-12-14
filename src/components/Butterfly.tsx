import { motion } from "framer-motion";

export default function Butterfly() {
  return (
    <motion.div
      className="relative w-[220px] h-[220px] md:w-[280px] md:h-[280px]"
      animate={{
      y: [0, -32, 8, -22, 12, -8, 0],
        x: [0, 28, -22, 18, -30, 10, 0],
        rotate: [0, -8, 6, -5, 7, -3, 0],
        scale: [1, 1.06, 0.98, 1.05, 1, 1.02, 1],
      }}
      transition={{
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
        <motion.div
        className="absolute inset-[-30%] rounded-full bg-[#E8C97A]/30 blur-[70px]"
        animate={{
            scale:[1, 1.25, 1.1, 1.35, 1],
            opacity: [0.5, 0.9, 0.6, 1, 0.5]
        }}
        transition={{duration: 2.2, repeat: Infinity, ease: "easeInOut"}}
        />

      <motion.img
        src="/src/assets/titli.png"
        alt="Butterfly"
        className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(232,201,122,0.5)]"
        animate={{ scaleX: [1, 0.72, 1, 0.82, 1], scaleY:[1, 1.04, 1, 0.96, 1], rotate: [0, -2, 2, -1, 0]}}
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
