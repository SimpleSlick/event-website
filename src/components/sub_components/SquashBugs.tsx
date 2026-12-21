import { useMemo, useState } from "react";
type Splat = { id: number; x: number; y: number; dx: number };
export default function SquashBugs({ onSquash }: { onSquash: () => void }) {
  const bugs = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => {
        const d = 26 + Math.random() * 30;
        return {
          id: i,
          rev: i % 2 === 1,
          dur: d,
          delay: -Math.random() * d,
          bottom: Math.random() * 6,
        };
      }),
    [],
  );
  const [dead, setDead] = useState<number[]>([]);
  const [splats, setSplats] = useState<Splat[]>([]);
  const squash = (e: React.MouseEvent, id: number) => {
    if (dead.includes(id)) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const s = {
      id: Date.now() + id,
      x: r.left,
      y: r.top,
      dx: Math.random() * 80 - 40,
    };
    setSplats((p) => [...p, s]);
    setDead((p) => [...p, id]);
    onSquash();
    setTimeout(() => setSplats((p) => p.filter((x) => x.id !== s.id)), 1900);
    setTimeout(() => setDead((p) => p.filter((x) => x !== id)), 4000);
  };
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-2 z-[45] h-11 overflow-hidden">
        {bugs.map((b) => (
          <div
            key={b.id}
            onClick={(e) => squash(e, b.id)}
            className="pointer-events-auto absolute left-0 cursor-pointer text-[26px]"
            style={{
              bottom: b.bottom,
              opacity: dead.includes(b.id) ? 0 : 1,
              animation: `${b.rev ? "bhWalkR" : "bhWalk"} ${b.dur}s linear ${b.delay}s infinite`,
              animationPlayState: dead.includes(b.id) ? "paused" : "running",
            }}
          >
            <span
              className="bh-wig"
              style={b.rev ? { transform: "scaleX(-1)" } : undefined}
            >
              🐛
            </span>
          </div>
        ))}
      </div>
      {splats.map((s) => (
        <div
          key={s.id}
          className="bh-splat pointer-events-none fixed z-[60] text-[28px]"
          style={{ left: s.x, top: s.y, ["--x" as any]: `${s.dx}px` }}
        >
          🦋
        </div>
      ))}
    </>
  );
}
