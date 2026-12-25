import { useMemo } from "react";
export default function Background() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const d = 12 + Math.random() * 12;
        return {
          e: ["❤️", "💖", "✨", "🔥"][i % 4],
          left: Math.random() * 94,
          size: 16 + Math.random() * 16,
          d,
          delay: -Math.random() * d,
          x: Math.random() * 80 - 40,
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
      {hearts.map((h, i) => (
        <span
          key={i}
          className="rm-fh absolute"
          style={{
            left: `${h.left}%`,
            bottom: -40,
            fontSize: h.size,
            opacity: 0.6,
            animationDuration: `${h.d}s`,
            animationDelay: `${h.delay}s`,
            ["--x" as any]: `${h.x}px`,
          }}
        >
          {h.e}
        </span>
      ))}
    </div>
  );
}