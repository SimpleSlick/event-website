import { useMemo } from "react";
export default function Background() {
  const notes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const d = 14 + Math.random() * 14;
        return {
          e: ["♪", "♫", "♬", "♩"][i % 4],
          color: ["#ff3d9a", "#ffd25a", "#38e8ff"][i % 3],
          left: Math.random() * 94,
          size: 18 + Math.random() * 20,
          d,
          delay: -Math.random() * d,
          x: Math.random() * 80 - 40,
          r: Math.random() * 60 - 30,
        };
      }),
    [],
  );
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {notes.map((n, i) => (
        <span
          key={i}
          className="th-nn absolute"
          style={{
            left: `${n.left}%`,
            bottom: -40,
            color: n.color,
            fontSize: n.size,
            opacity: 0.7,
            textShadow: "0 0 12px currentColor",
            animationDuration: `${n.d}s`,
            animationDelay: `${n.delay}s`,
            ["--x" as any]: `${n.x}px`,
            ["--r" as any]: `${n.r}deg`,
          }}
        >
          {n.e}
        </span>
      ))}
    </div>
  );
}
