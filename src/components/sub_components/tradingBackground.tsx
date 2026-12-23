import { useMemo } from "react";
export default function Background() {
  const chips = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => {
        const up = i % 2 === 0,
          d = 16 + Math.random() * 14;
        return {
          up,
          text:
            (up ? "▲ +" : "▼ -") + (Math.random() * 5 + 0.3).toFixed(1) + "%",
          left: Math.random() * 90,
          d,
          delay: -Math.random() * d,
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
      {chips.map((c, i) => (
        <span
          key={i}
          className="mono dt-pp absolute rounded-md border font-semibold"
          style={{
            left: `${c.left}%`,
            bottom: -40,
            fontSize: 13,
            padding: "3px 8px",
            background: "#0e151bcc",
            color: c.up ? "#22e58a" : "#ff4d5e",
            borderColor: "currentColor",
            opacity: 0.55,
            animationDuration: `${c.d}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          {c.text}
        </span>
      ))}
    </div>
  );
}
