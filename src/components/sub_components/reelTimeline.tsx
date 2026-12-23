import { useEffect, useRef } from "react";
import { Timer } from "lucide-react";
import { TRACKS } from "../../data/ReelData";
import Reveal, { SectionTitle, sec, secStyle } from "./reelReveal";
export default function Timeline() {
  const box = useRef<HTMLDivElement>(null),
    head = useRef<HTMLDivElement>(null),
    time = useRef<HTMLElement>(null);
  const pos = useRef(0),
    hold = useRef(0);
  const setP = (p: number) => {
    pos.current = Math.max(0, Math.min(1, p));
    const w = (box.current?.clientWidth || 0) - 28;
    if (head.current) head.current.style.left = `${14 + pos.current * w}px`;
    if (time.current)
      time.current.textContent =
        "00:" + String(Math.round(pos.current * 15)).padStart(2, "0");
  };
  useEffect(() => {
    let raf = 0,
      last = 0;
    const lp = (ts: number) => {
      const dt = last ? (ts - last) / 1000 : 0;
      last = ts;
      if (hold.current > 0) hold.current -= dt;
      else setP(pos.current + dt / 15 > 1 ? 0 : pos.current + dt / 15);
      raf = requestAnimationFrame(lp);
    };
    setP(0);
    raf = requestAnimationFrame(lp);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <section id="edit" className={sec} style={secStyle}>
      <SectionTitle small="// EDIT MODE">Tap the timeline</SectionTitle>
      <Reveal>
        <p className="text-[#9d90b0]" style={{ maxWidth: "50ch" }}>
          Tap anywhere on the tracks to jump the playhead, just like in a real
          editor.
        </p>
      </Reveal>
      <Reveal>
        <div
          ref={box}
          onPointerDown={(e) => {
            const r = box.current!.getBoundingClientRect();
            setP((e.clientX - r.left - 14) / (r.width - 28));
            hold.current = 1.5;
          }}
          className="relative cursor-pointer select-none overflow-hidden border bg-[#16101f] p-3.5"
          style={{
            marginTop: 24,
            borderColor: "rgba(255,45,138,.3)",
            borderRadius: 18,
            touchAction: "pan-y",
          }}
        >
          {TRACKS.map((track, i) => (
            <div
              key={i}
              className="relative rounded-lg bg-white/[.03]"
              style={{ height: 34, marginBottom: i < 2 ? 8 : 0 }}
            >
              {track.map((c) => (
                <span
                  key={c.t}
                  className="absolute overflow-hidden whitespace-nowrap rounded-md pl-2 font-bold"
                  style={{
                    left: `${c.l}%`,
                    width: `${c.w}%`,
                    top: 3,
                    bottom: 3,
                    background: c.bg,
                    color: (c as any).dark ? "#2a1a00" : "#fff",
                    fontSize: 11,
                    lineHeight: "28px",
                  }}
                >
                  {c.t}
                </span>
              ))}
            </div>
          ))}
          <div
            ref={head}
            className="absolute bottom-0 top-0 z-[3] bg-white"
            style={{ left: 14, width: 2, boxShadow: "0 0 10px #fff" }}
          >
            <span
              className="absolute"
              style={{
                top: -2,
                left: -5,
                border: "6px solid transparent",
                borderTopColor: "#fff",
              }}
            />
          </div>
          <div
            className="mt-2.5 flex justify-between font-bold text-[#9d90b0]"
            style={{ fontSize: 12 }}
          >
            <span className="flex items-center gap-1">
              <Timer size={13} />
              <b ref={time} className="text-[#2de2ff]">
                00:00
              </b>{" "}
              / 00:15
            </span>
            <span>Playing…</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
