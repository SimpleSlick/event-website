import { useEffect, useState } from "react";
import { RULES, PRIZES, TARGET } from "../../data/aiData";
import Reveal, {
  SectionTitle,
  sec,
  secStyle,
  ln,
  btnP,
  btnPStyle,
} from "./aiReveal";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Rules() {
  return (
    <section id="rules" className={sec} style={secStyle}>
      <SectionTitle small="// RULES.md">Rules and regulations</SectionTitle>
      <Reveal>
        <details
          className="ai-details mt-2.5 border bg-white/[.02]"
          style={{ ...ln, borderRadius: 14 }}
        >
          <summary
            className="flex cursor-pointer items-center justify-between px-4 py-3.5 font-bold"
            style={{ fontSize: 16 }}
          >
            Read the 9 rules
          </summary>
          <ol
            className="m-0 list-decimal pb-4 pr-4 text-[#9d93c4]"
            style={{ paddingLeft: 38 }}
          >
            {RULES.map((r) => (
              <li key={r} className="my-1.5">
                {r}
              </li>
            ))}
          </ol>
        </details>
      </Reveal>
    </section>
  );
}
const XS = [30, 110, 200, 290];
const YS = [
  [40, 100, 160],
  [30, 80, 130, 180],
  [50, 100, 150],
  [40, 100, 160],
];
export function Prizes() {
  const [edgeLayer, setEdgeLayer] = useState(-1);
  const [nodeLayer, setNodeLayer] = useState(-1);
  const [fired, setFired] = useState<boolean[]>([false, false, false]);
  const [busy, setBusy] = useState(false);
  const [label, setLabel] = useState("▶ RUN INFERENCE");
  const clear = () => {
    setEdgeLayer(-1);
    setNodeLayer(-1);
    setFired([false, false, false]);
  };
  const run = async () => {
    if (busy) return;
    setBusy(true);
    clear();
    await sleep(50);
    for (let L = 0; L < 3; L++) {
      setEdgeLayer(L);
      await sleep(450);
      if (L < 2) setNodeLayer(L + 1);
      await sleep(200);
    }
    for (let k = 2; k >= 0; k--) {
      setFired((s) => {
        const n = [...s];
        n[k] = true;
        return n;
      });
      await sleep(650);
    }
    setBusy(false);
    setLabel("↻ RUN AGAIN");
  };
  const pick = (i: number) => {
    setEdgeLayer(2);
    setNodeLayer(3);
    setFired((s) => {
      const n = [...s];
      n[i] = true;
      return n;
    });
  };
  return (
    <section id="prizes" className={sec} style={secStyle}>
      <SectionTitle small="// INFERENCE">Run the winning model</SectionTitle>
      <Reveal>
        <svg
          viewBox="0 0 320 200"
          aria-label="Neural network"
          className="mx-auto mt-5 block h-auto w-full"
          style={{ maxWidth: 520 }}
        >
          {[0, 1, 2].map((L) =>
            YS[L].map((y1) =>
              YS[L + 1].map((y2) => {
                const on = L <= edgeLayer;
                return (
                  <line
                    key={`${L}-${y1}-${y2}`}
                    x1={XS[L]}
                    y1={y1}
                    x2={XS[L + 1]}
                    y2={y2}
                    stroke={on ? "#29e0ff" : "#3a3470"}
                    strokeWidth={on ? 1.8 : 1}
                    style={{ transition: "stroke .4s,stroke-width .4s" }}
                  />
                );
              }),
            ),
          )}
          {XS.map((x, L) =>
            YS[L].map((y, i) => {
              const fire = L === 3 && fired[i];
              const on =
                fire ||
                (L > 0 && L < 3 && L <= nodeLayer) ||
                (L === 3 && nodeLayer === 3 && fired[i]);
              return (
                <circle
                  key={`${L}-${y}`}
                  cx={x}
                  cy={y}
                  r={L === 3 ? 11 : 8}
                  fill={fire ? "#b6ff5a" : on ? "#8a5cff" : "#12102a"}
                  stroke={on || fire ? "#fff" : "#5a52a0"}
                  strokeWidth="2"
                  style={{
                    transition: "all .3s",
                    filter: fire ? "drop-shadow(0 0 7px #b6ff5a)" : "none",
                  }}
                />
              );
            }),
          )}
        </svg>
      </Reveal>
      <Reveal>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {PRIZES.map((p, i) => {
            const on = fired[i];
            return (
              <div
                key={p}
                onClick={() => pick(i)}
                className="cursor-pointer border px-1.5 py-3 text-center"
                style={{
                  borderColor: on ? "#b6ff5a" : "rgba(138,92,255,.38)",
                  borderRadius: 16,
                  background: "#ffffff05",
                  opacity: on ? 1 : 0.55,
                  transition: "all .5s",
                  boxShadow: on ? "0 0 26px -4px #b6ff5a" : "none",
                  transform: on ? "translateY(-4px)" : "none",
                }}
              >
                <b
                  className="di block"
                  style={{
                    fontSize: "clamp(20px,6vw,30px)",
                    color: on ? "#b6ff5a" : "#29e0ff",
                  }}
                >
                  {p}
                </b>
                <small
                  className="mt-1 block font-bold leading-[1.3]"
                  style={{ fontSize: 11, color: on ? "#efeaff" : "#9d93c4" }}
                >
                  ₹ TBA + goodies
                </small>
              </div>
            );
          })}
        </div>
      </Reveal>
      <Reveal>
        <div className="mt-5 flex justify-center gap-2.5">
          <button
            disabled={busy}
            onClick={run}
            className={`${btnP} disabled:opacity-60`}
            style={{ ...btnPStyle, padding: "11px 20px", fontSize: 13 }}
          >
            {label}
          </button>
        </div>
      </Reveal>
    </section>
  );
}
export function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const d = Math.max(0, TARGET - now),
    pad = (n: number) => String(n).padStart(2, "0");
  const vals = [
    [pad(Math.floor(d / 864e5) % 1e5), "DAYS"],
    [pad(Math.floor(d / 36e5) % 24), "HRS"],
    [pad(Math.floor(d / 6e4) % 60), "MINS"],
    [pad(Math.floor(d / 1e3) % 60), "SECS"],
  ];
  return (
    <section id="countdown" className={sec} style={secStyle}>
      <SectionTitle small="// ARENA OPENS IN">
        Compiling the future
      </SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="border bg-[#120f26] px-1 py-4"
              style={{ ...ln, borderRadius: 16 }}
            >
              <b
                className="di ai-gt block leading-none"
                style={{ fontSize: "clamp(24px,8vw,44px)" }}
              >
                {v}
              </b>
              <small
                className="font-bold tracking-[.16em] text-[#9d93c4]"
                style={{ fontSize: 10 }}
              >
                {l}
              </small>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export function Register() {
  return (
    <section id="register" className={sec} style={secStyle}>
      <Reveal>
        <div
          className="border-2 border-[#8a5cff] px-5 py-8 text-center"
          style={{
            borderRadius: 26,
            background:
              "radial-gradient(90% 90% at 50% 0,rgba(138,92,255,.28),transparent 70%),#120f26",
          }}
        >
          <h2
            className="di leading-[1.05]"
            style={{ fontSize: "clamp(26px,7vw,40px)" }}
          >
            Ready to build with <span className="ai-gt">AI</span>?
          </h2>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#9d93c4]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Celebrating 25 Years of IT. Think. Innovate.
            Transform. Prizes and time slots to be announced.
          </p>
          <a href="#register" className={btnP} style={btnPStyle}>
            REGISTER YOUR TEAM
          </a>
        </div>
      </Reveal>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="relative z-[2] px-5 pt-5 text-center text-[#9d93c4]"
      style={{ paddingBottom: 50, fontSize: 13 }}
    >
      Department of Information Technology · Bhavan’s College (Autonomous)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
