import { useEffect, useRef, useState } from "react";

type Mark = { id: number; x: number; y: number; dmg: number };

export default function ShootLayer({
  mainRef,
}: {
  mainRef: React.RefObject<HTMLElement | null>;
}) {
  const [marks, setMarks] = useState<Mark[]>([]);
  const [holes, setHoles] = useState<Mark[]>([]);
  const hits = useRef(0);

  useEffect(() => {
    const shoot = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,[data-noshoot]")) return;

      hits.current += 1;
      const el = document.getElementById("bgmi-hits");
      if (el) el.textContent = `HITS ${hits.current}`;

      const main = mainRef.current;
      if (main) {
        main.classList.remove("bg-recoil");
        void main.offsetWidth;
        main.classList.add("bg-recoil");
      }

      const m = {
        id: Date.now() + Math.random(),
        x: e.clientX,
        y: e.clientY,
        dmg: 18 + ((Math.random() * 30) | 0),
      };
      setMarks((s) => [...s, m]);
      setTimeout(() => setMarks((s) => s.filter((x) => x.id !== m.id)), 900);
      setHoles((s) => [...s.slice(-11), m]);
      setTimeout(() => setHoles((s) => s.filter((x) => x.id !== m.id)), 3000);
    };
    addEventListener("pointerdown", shoot);
    return () => removeEventListener("pointerdown", shoot);
  }, [mainRef]);

  return (
    <>
      {holes.map((h) => (
        <div
          key={h.id}
          className="pointer-events-none fixed rounded-full"
          style={{
            left: h.x, top: h.y, width: 16, height: 16, margin: -8, zIndex: 65,
            background:
              "radial-gradient(circle,#000 0 30%,#3a3a32 31% 55%,transparent 56%)",
            animation: "bgHole 3s forwards",
          }}
        />
      ))}
      {marks.map((m) => (
        <div
          key={m.id}
          className="pointer-events-none fixed"
          style={{ left: m.x, top: m.y, zIndex: 70 }}
        >
          <b
            className="absolute"
            style={{
              left: -10, top: -10, width: 20, height: 20,
              background:
                "linear-gradient(45deg,transparent 42%,#fff 42% 58%,transparent 58%),linear-gradient(-45deg,transparent 42%,#fff 42% 58%,transparent 58%)",
              animation: "bgHitMark .35s forwards",
            }}
          />
          <span
            className="st absolute text-[#ffb21a]"
            style={{
              left: 14, top: -28, fontSize: 22,
              textShadow: "2px 2px 0 #000",
              animation: "bgDamage .9s forwards",
            }}
          >
            -{m.dmg}
          </span>
        </div>
      ))}
    </>
  );
}