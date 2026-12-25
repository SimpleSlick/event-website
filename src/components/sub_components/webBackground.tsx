import { useMemo } from "react";
const TAGS = [
  "<div>",
  "</>",
  "{ }",
  "#8b6bff",
  "flex",
  "px",
  "::after",
  "100%",
  "grid",
  "z-index",
  "<img>",
  "rem",
];
const COLORS = ["#2de2ff", "#ff4fa3", "#b6ff4d", "#8b6bff"];
export default function Background() {
  const props = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const d = 18 + Math.random() * 22;
        return {
          id: i,
          tag: TAGS[i % TAGS.length],
          left: Math.random() * 92,
          dur: d,
          delay: -Math.random() * d,
          rot: Math.random() * 80 - 40,
          color: COLORS[i % 4],
        };
      }),
    [],
  );
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed left-0 right-0 opacity-50"
        style={{
          zIndex: 1,
          height: 1,
          background: "#ff4fa3",
          animation: "wrGy 14s ease-in-out infinite alternate",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed top-0 bottom-0 opacity-50"
        style={{
          zIndex: 1,
          width: 1,
          background: "#ff4fa3",
          animation: "wrGx 18s ease-in-out infinite alternate",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {props.map((p) => (
          <span
            key={p.id}
            className="mono absolute font-semibold"
            style={{
              bottom: -50,
              left: `${p.left}%`,
              fontSize: 14,
              padding: "4px 9px",
              borderRadius: 8,
              border: "1px solid rgba(139,107,255,.3)",
              background: "#13112bcc",
              color: p.color,
              ["--r" as any]: `${p.rot}deg`,
              animation: `wrDrift ${p.dur}s linear ${p.delay}s infinite`,
            }}
          >
            {p.tag}
          </span>
        ))}
      </div>
    </>
  );
}
