import { useEffect, useRef, useState } from "react";
import { PROBLEMS, SLIDERS } from "../../data/aiData";
import Reveal, {
  SectionTitle,
  sec,
  secStyle,
  ln,
  btnP,
  btnPStyle,
  btnG,
} from "./aiReveal";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const box = "border bg-[#120f26] p-5 h-full";
const boxStyle = { ...ln, borderRadius: 22, marginTop: 24 } as const;

function BoxTitle({ children }: { children: string }) {
  return (
    <h3
      className="mb-1.5 font-bold tracking-[.16em] text-[#29e0ff]"
      style={{ fontSize: 13 }}
    >
      {children}
    </h3>
  );
}
function Spinner() {
  const [text, setText] = useState("Tap “Spin” to get a challenge");
  const [spinning, setSpinning] = useState(false);
  const [done, setDone] = useState(false);
  const [label, setLabel] = useState("SPIN AN IDEA");
  const spin = async () => {
    if (spinning) return;
    setSpinning(true);
    setDone(false);
    let d = 60,
      last = -1;
    for (let i = 0; i < 16; i++) {
      let k;
      do {
        k = (Math.random() * PROBLEMS.length) | 0;
      } while (k === last);
      last = k;
      setText(PROBLEMS[k]);
      await sleep(d);
      d += i * 9;
    }
    setSpinning(false);
    setDone(true);
    await sleep(900);
    setDone(false);
    setLabel("SPIN AGAIN");
  };
  return (
    <div className={box} style={boxStyle}>
      <BoxTitle>IDEA SPRINT · SPIN A PROBLEM</BoxTitle>
      <p className="mb-3.5 mt-0 text-[#9d93c4]" style={{ fontSize: 15 }}>
        Not sure where to start? Spin for an example problem statement.
      </p>
      <div
        className={`di grid place-items-center border border-dashed p-3.5 text-center leading-[1.2] ${spinning ? "ai-reel-sp" : ""}`}
        style={{
          ...ln,
          minHeight: 96,
          borderRadius: 16,
          fontSize: "clamp(20px,5.6vw,28px)",
          color: done ? "#b6ff5a" : undefined,
          background:
            "radial-gradient(80% 100% at 50% 0,rgba(138,92,255,.2),transparent 70%)",
        }}
      >
        {text}
      </div>
      <button
        disabled={spinning}
        onClick={spin}
        className={`${btnP} mt-3.5 disabled:opacity-60`}
        style={{ ...btnPStyle, padding: "11px 20px", fontSize: 13 }}
      >
        {label}
      </button>
    </div>
  );
}
function PitchTimer() {
  const [left, setLeft] = useState(300);
  const [phase, setPhase] = useState("READY");
  const [running, setRunning] = useState(false);
  const mode = useRef(0);
  useEffect(() => {
    if (!running) return;
    const ti = setInterval(() => {
      setLeft((l) => {
        if (l - 1 < 0) {
          if (mode.current === 1) {
            mode.current = 2;
            setPhase("Q&A TIME");
            return 120;
          }
          clearInterval(ti);
          setRunning(false);
          setPhase("TIME UP");
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(ti);
  }, [running]);
  const toggle = () => {
    if (running) {
      setRunning(false);
      setLeft(300);
      mode.current = 0;
      setPhase("READY");
      return;
    }
    mode.current = 1;
    setLeft(300);
    setPhase("PITCH + DEMO");
    setRunning(true);
  };
  const show = `${String((left / 60) | 0).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  return (
    <div className={box} style={boxStyle}>
      <BoxTitle>DEMO SHOWDOWN · PITCH TIMER</BoxTitle>
      <p className="mb-3.5 mt-0 text-[#9d93c4]" style={{ fontSize: 15 }}>
        5 minutes to present and demo, then 2 minutes of questions.
      </p>
      <div className="text-center">
        <div
          className="font-bold tracking-[.2em] text-[#ff4fd8]"
          style={{ fontSize: 13, minHeight: 20 }}
        >
          {phase}
        </div>
        <div className="di" style={{ fontSize: "clamp(46px,14vw,72px)" }}>
          {show}
        </div>
        <button
          onClick={toggle}
          className={`${btnG} mt-3.5`}
          style={{ padding: "11px 20px", fontSize: 13 }}
        >
          {running ? "RESET" : "START PITCH"}
        </button>
      </div>
    </div>
  );
}
function Judging() {
  const [vals, setVals] = useState(SLIDERS.map((s) => s.value));
  const total = vals.reduce((a, b) => a + b, 0);
  const verdict =
    total < 40
      ? "Keep iterating"
      : total < 70
        ? "Strong prototype"
        : total < 90
          ? "Podium contender"
          : "Arena champion";
  return (
    <div className={box} style={boxStyle}>
      <BoxTitle>JUDGING · SCORE YOUR IDEA</BoxTitle>
      <p className="mb-3.5 mt-0 text-[#9d93c4]" style={{ fontSize: 15 }}>
        Move the sliders to see how the 100 marks add up.
      </p>
      {SLIDERS.map((s, i) => (
        <div
          key={s.label}
          className="my-2 grid items-center gap-x-3 gap-y-1"
          style={{ gridTemplateColumns: "1fr 54px" }}
        >
          <label
            htmlFor={`ai-s${i}`}
            className="font-bold"
            style={{ fontSize: 14 }}
          >
            {s.label}
          </label>
          <output
            className="di text-right text-[#b6ff5a]"
            style={{ fontSize: 15 }}
          >
            {vals[i]}/{s.max}
          </output>
          <input
            id={`ai-s${i}`}
            type="range"
            min={0}
            max={s.max}
            value={vals[i]}
            onChange={(e) =>
              setVals((v) => {
                const n = [...v];
                n[i] = +e.target.value;
                return n;
              })
            }
            className="w-full"
            style={{ gridColumn: "1/-1", accentColor: "#ff4fd8", height: 28 }}
          />
        </div>
      ))}
      <div className="mt-4 flex items-center gap-5 border-t pt-4" style={ln}>
        <svg
          viewBox="0 0 120 120"
          aria-hidden
          className="flex-none"
          style={{ width: 112, height: 112, transform: "rotate(-90deg)" }}
        >
          <defs>
            <linearGradient id="ai-rg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#29e0ff" />
              <stop offset="1" stopColor="#ff4fd8" />
            </linearGradient>
          </defs>
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#ffffff14"
            strokeWidth="10"
          />
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="url(#ai-rg)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="326.7"
            strokeDashoffset={326.7 * (1 - total / 100)}
            style={{ transition: "stroke-dashoffset .5s" }}
          />
        </svg>
        <div>
          <b className="di block" style={{ fontSize: 38 }}>
            {total}
          </b>
          <small className="text-[#9d93c4]">out of 100</small>
          <div className="font-bold text-[#ff4fd8]">{verdict}</div>
        </div>
      </div>
    </div>
  );
}
export default function TryArena() {
  return (
    <section id="try" className={sec} style={secStyle}>
      <SectionTitle small="// WARM UP">Try the arena</SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <Spinner />
        </Reveal>
        <Reveal delay={0.08}>
          <PitchTimer />
        </Reveal>
      </div>
      <Reveal>
        <Judging />
      </Reveal>
    </section>
  );
}
