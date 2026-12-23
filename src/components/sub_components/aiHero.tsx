import { Calendar, MapPin, Sparkles } from "lucide-react";
import { STATS } from "../../data/aiData";
import { btnP, btnPStyle, btnG, ln } from "./aiReveal";
const RINGS = [
  {
    inset: "0",
    border: "1.5px dashed rgba(41,224,255,.5)",
    dur: "16s",
    dir: "normal",
    dot: "#29e0ff",
  },
  {
    inset: "12%",
    border: "1.5px dashed rgba(255,79,216,.5)",
    dur: "11s",
    dir: "reverse",
    dot: "#ff4fd8",
  },
  {
    inset: "24%",
    border: "1.5px solid rgba(138,92,255,.6)",
    dur: "7s",
    dir: "normal",
    dot: "#b6ff5a",
  },
];
export default function Hero() {
  return (
    <section
      className="relative z-[2] mx-auto flex flex-col items-center justify-center px-5 pb-16 pt-24 text-center md:px-12"
      style={{ maxWidth: 1080, minHeight: "100svh" }}
    >
      <div
        className="font-bold tracking-[.28em] text-[#ff4fd8]"
        style={{ fontSize: 12 }}
      >
        TECHMANIA 4.0 · TECHNICAL EVENT
      </div>
      <div
        aria-hidden
        className="ai-arena relative grid place-items-center"
        style={{
          width: "min(70vw,270px)",
          aspectRatio: "1",
          margin: "22px 0 6px",
        }}
      >
        {RINGS.map((r, i) => (
          <i
            key={i}
            className="ai-spin absolute rounded-full"
            style={{
              inset: r.inset,
              border: r.border,
              animationDuration: r.dur,
              animationDirection: r.dir as any,
            }}
          >
            <span
              className="absolute rounded-full"
              style={{
                top: -5,
                left: "50%",
                width: 10,
                height: 10,
                marginLeft: -5,
                background: r.dot,
                boxShadow: `0 0 14px 3px ${r.dot}`,
              }}
            />
          </i>
        ))}
        <div
          className="di ai-core relative grid place-items-center rounded-full"
          style={{
            width: "36%",
            aspectRatio: "1",
            fontSize: "clamp(24px,8vw,38px)",
            color: "#10052a",
            background:
              "radial-gradient(circle at 35% 30%,#fff,#29e0ff 30%,#8a5cff 70%)",
            boxShadow: "0 0 50px 10px rgba(138,92,255,.6)",
          }}
        >
          AI
        </div>
      </div>
      <h1
        className="di ai-gt mb-1 mt-4 leading-[1.05] tracking-[-.02em]"
        style={{ fontSize: "clamp(46px,13vw,118px)" }}
      >
        AI Arena
      </h1>
      <div
        className="di font-bold tracking-[.06em]"
        style={{ fontSize: "clamp(15px,4.2vw,21px)" }}
      >
        BUILD WITH AI
      </div>
      <div
        className="mt-2 font-medium text-[#9d93c4]"
        style={{ fontSize: "clamp(17px,4.6vw,22px)" }}
      >
        <b className="font-medium text-[#b6ff5a]">Imagine.</b> Innovate.
        Automate.
      </div>
      <div className="my-6 flex flex-wrap justify-center gap-3">
        <a href="#register" className={btnP} style={btnPStyle}>
          ENTER THE ARENA
        </a>
        <a href="#rounds" className={btnG} style={{ fontSize: 14 }}>
          THE ROUNDS
        </a>
      </div>
      <div className="grid w-full grid-cols-4 gap-2" style={{ maxWidth: 640 }}>
        {STATS.map(([v, l]) => (
          <div
            key={l}
            className="border bg-white/[.03] px-1 py-3"
            style={{ ...ln, borderRadius: 16 }}
          >
            <b
              className="di block text-[#29e0ff]"
              style={{ fontSize: "clamp(17px,5.2vw,26px)" }}
            >
              {v}
            </b>
            <small
              className="font-bold tracking-[.1em] text-[#9d93c4]"
              style={{ fontSize: 10 }}
            >
              {l}
            </small>
          </div>
        ))}
      </div>
      <div
        className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-medium text-[#9d93c4]"
        style={{ fontSize: 14 }}
      >
        <span className="flex items-center gap-1.5">
          <Calendar size={14} />
          19 Jan 2027
        </span>
        ·
        <span className="flex items-center gap-1.5">
          <MapPin size={14} />
          Bhavan’s College
        </span>
        ·
        <span className="flex items-center gap-1.5">
          <Sparkles size={14} />
          Beginner to Advanced
        </span>
      </div>
    </section>
  );
}
