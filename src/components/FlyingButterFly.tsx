import { motion } from "framer-motion";
import { useMemo } from "react";

type Props = {
  size?: number;
  duration?: number;
  delay?: number;
  opacity?: number;
  // if you don't pass from, it picks a random edge
  from?: "left" | "right" | "top" | "bottom" | "random";
  seed?: number;
};

const EDGES = ["left", "right", "top", "bottom"] as const;

export default function FlyingButterfly({
  size = 140,
  duration = 14,
  delay = 0,
  opacity = 0.95,
  from = "random",
  seed = 0,
}: Props) {
  const path = useMemo(() => {
    const edge = from === "random" ? EDGES[Math.floor(Math.random() * 4)] : from;
    // random start point on that edge, random end point on opposite edge
    const r = (min: number, max: number) => min + Math.random() * (max - min);

    let start = { x: 0, y: 0 };
    let end = { x: 0, y: 0 };
    if (edge === "left") { start = { x: -25, y: r(0, 85) }; end = { x: 125, y: r(0, 85) }; }
    if (edge === "right") { start = { x: 125, y: r(0, 85) }; end = { x: -25, y: r(0, 85) }; }
    if (edge === "top") { start = { x: r(0, 95), y: -25 }; end = { x: r(0, 95), y: 110 }; }
    if (edge === "bottom") { start = { x: r(0, 95), y: 110 }; end = { x: r(0, 95), y: -25 }; }

    // 6 random waypoints in between - so it never flies in a straight line
    const points = Array.from({ length: 6 }, () => ({
      x: r(5, 95),
      y: r(5, 85),
    }));

    const allX = [start.x, ...points.map(p => p.x), end.x].map(v => `${v}vw`);
    const allY = [start.y, ...points.map(p => p.y), end.y].map(v => `${v}vh`);

    // face the direction of travel - flip only for right-to-left
    const flip = edge === "right";
    return { x: allX, y: allY, flip };
  }, [from, seed]);

  return (
    <motion.div
      className="absolute top-0 left-0 pointer-events-none"
      style={{ width: size, height: size, opacity, zIndex: 5 }}
      initial={{ x: path.x[0], y: path.y[0] }}
      animate={{ x: path.x, y: path.y }}
      transition={{
        duration,
        delay,
        repeat: Infinity, // flies till the end, then instantly restarts off-screen
        repeatDelay: 0, // NO pause between loops
        ease: "easeInOut",
        times: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.88, 1],
      }}
    >
      {/* Mirror if flying right -> left */}
      <div className="w-full h-full" style={{ transform: path.flip ? "scaleX(-1)" : "none" }}>
        <motion.div
          className="absolute rounded-full"
          style={{ inset: "-30%", background: "rgba(232,201,122,0.35)", filter: "blur(60px)" }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        {/* Wing flap + banking + bob - all in one, so it feels alive */}
        <motion.img
          src="/src/assets/titli.png"
          alt=""
          className="relative z-10 w-full h-full object-contain"
          style={{ filter: "drop-shadow(0 0 30px rgba(232,201,122,0.8))" }}
          animate={{
            scaleX: [1, 0.45, 1, 0.6, 1],
            scaleY: [1, 1.06, 1, 0.94, 1],
            y: [0, -16, 4, -12, 0],
            rotate: [0, -10, 8, -6, 0], // banking left/right like real flight
          }}
          transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
}