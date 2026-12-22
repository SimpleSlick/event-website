import { useMemo } from "react";
export default function Background() {
  const chutes = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const d = 22 + Math.random() * 20;
        return {
          id: i,
          left: 4 + Math.random() * 88,
          size: 22 + Math.random() * 22,
          dur: d,
          delay: -Math.random() * d,
        };
      }),
    [],
  );
  const tracers = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const d = 4 + Math.random() * 5;
        return {
          id: i,
          top: 4 + Math.random() * 92,
          angle: Math.random() * 24 - 12,
          dur: d,
          delay: -Math.random() * d,
        };
      }),
    [],
  );
  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {chutes.map((p) => (
          <div
            key={p.id}
            className="absolute opacity-80"
            style={{
              top: -70,
              left: `${p.left}%`,
              fontSize: p.size,
              animation: `bgFall ${p.dur}s linear ${p.delay}s infinite`,
            }}
          >
            <span
              className="block"
              style={{
                animation: "bgSway 4s ease-in-out infinite alternate",
                filter: "drop-shadow(0 6px 8px #0008)",
              }}
            >
              🪂
            </span>
          </div>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {tracers.map((t) => (
          <div
            key={t.id}
            className="absolute left-0 opacity-0"
            style={{
              top: `${t.top}%`,
              width: 150,
              height: 2,
              background: "linear-gradient(90deg,transparent,#fff 70%,#ffb21a)",
              boxShadow: "0 0 10px #ffb21a",
              ["--a" as any]: `${t.angle}deg`,
              animation: `bgTracer ${t.dur}s linear ${t.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </>
  );
}
