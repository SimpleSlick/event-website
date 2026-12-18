import { motion } from "framer-motion";

// brighter gold palette
const BLOBS = [
  { color: "#D9A441", size: "58vmax", left: "-10%", top: "-15%", x: [0, 299, -104, 0], y: [0, 196, 334, 0], s: [1, 1.45, 0.85, 1], d: 11, o: 0.52 },
  { color: "#FFE9B8", size: "48vmax", left: "55%", top: "-20%", x: [0, -334, -138, 0], y: [0, 276, 104, 0], s: [1, 0.75, 1.4, 1], d: 13, o: 0.43 },
  { color: "#B0802E", size: "52vmax", left: "65%", top: "45%", x: [0, -265, 150, 0], y: [0, -299, -104, 0], s: [1, 1.5, 0.95, 1], d: 12, o: 0.52 },
  { color: "#FFF3D6", size: "36vmax", left: "25%", top: "35%", x: [0, 368, 104, 0], y: [0, -150, 253, 0], s: [0.9, 1.35, 0.9, 0.9], d: 9, o: 0.30 },
  { color: "#8A6220", size: "50vmax", left: "-15%", top: "55%", x: [0, 230, 368, 0], y: [0, -230, -81, 0], s: [1, 1.3, 1.45, 1], d: 14, o: 0.55 },
  { color: "#FFD97A", size: "40vmax", left: "40%", top: "70%", x: [0, -299, 196, 0], y: [0, -265, -391, 0], s: [1, 1.4, 0.8, 1], d: 10, o: 0.40 },
  { color: "#FFFFFF", size: "24vmax", left: "15%", top: "10%", x: [0, 437, 196, 0], y: [0, 299, 495, 0], s: [0.8, 1.3, 0.85, 0.8], d: 7.5, o: 0.21 },
];

export default function LiquidBackground() {
  return (
    <div aria-hidden className="fixed inset-0 z-0 overflow-hidden pointer-events-none" style={{ background: "#0f0900" }}>
      {BLOBS.map((b, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            width: b.size, height: b.size, left: b.left, top: b.top,
            background: `radial-gradient(circle, ${b.color} 0%, transparent 68%)`,
            opacity: b.o,
            filter: "blur(45px)",
            willChange: "transform, border-radius",
          }}
          animate={{
            x: b.x,
            y: b.y,
            scale: b.s,
            rotate: [0, 70, -50, 0],
            // liquid morph - blob shape keeps changing, not a perfect circle
            borderRadius: [
              "60% 40% 55% 45% / 55% 60% 40% 45%",
              "40% 60% 45% 55% / 60% 40% 60% 40%",
              "55% 45% 60% 40% / 45% 55% 45% 60%",
              "60% 40% 55% 45% / 55% 60% 40% 45%",
            ],
          }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* lighter vignette - was 0.55, now 0.35 so it doesn't kill the brightness */}
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.51) 100%)",
      }} />
    </div>
  );
}