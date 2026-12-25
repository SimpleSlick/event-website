import { useEffect, useRef, useState } from "react";
import { Bell } from "lucide-react";
import { ROUNDS, RULES, ROWS, TARGET } from "../../data/TradingData";
import Reveal, { SectionTitle, sec, secStyle } from "./tradingReveal";
const ln = { borderColor: "rgba(34,229,138,.25)" };
export function How() {
  return (
    <section id="how" className={sec} style={secStyle}>
      <SectionTitle small="// THE ROUNDS">
        Three sessions to the top
      </SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {ROUNDS.map(([n, title, text], i) => (
          <Reveal key={n} delay={i * 0.08}>
            <div
              className="relative h-full border py-5 pr-5"
              style={{
                ...ln,
                borderRadius: 12,
                paddingLeft: 72,
                background: "linear-gradient(160deg,#101b22,#0b1217)",
              }}
            >
              <div
                className="mono dt-fl absolute grid place-items-center rounded-[10px] border border-[#22e58a] font-semibold text-[#22e58a]"
                style={{
                  left: 16,
                  top: 16,
                  width: 42,
                  height: 42,
                  fontSize: 18,
                  background: "rgba(34,229,138,.08)",
                  animationDelay: `${i * 0.4}s`,
                }}
              >
                {n}
              </div>
              <h3 className="font-bold" style={{ fontSize: 20 }}>
                {title}
              </h3>
              <p className="mb-0 mt-1 text-[#7f95a3]" style={{ fontSize: 15 }}>
                {text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
      <div
        className="grid grid-cols-2 gap-3 md:grid-cols-4"
        style={{ marginTop: 24 }}
      >
        {RULES.map(([b, p], i) => (
          <Reveal key={b} delay={i * 0.08}>
            <div
              className="h-full border bg-white/[.02] p-4"
              style={{ ...ln, borderRadius: 10 }}
            >
              <b
                className="mono mb-1 block font-semibold tracking-[.12em] text-[#ffc94a]"
                style={{ fontSize: 12 }}
              >
                {b}
              </b>
              <p className="m-0" style={{ fontSize: 15 }}>
                {p}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789₹+·";
type Arrow = { id: number; x: number; y: number; delay: number };
export function Prizes() {
  const [cells, setCells] = useState<string[][]>(
    ROWS.map(() => "TAP TO FLIP".split("")),
  );
  const [flipped, setFlipped] = useState<boolean[]>([false, false, false]);
  const [ring, setRing] = useState(0);
  const [arrows, setArrows] = useState<Arrow[]>([]);
  const busy = useRef<boolean[]>([false, false, false]);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const flip = (i: number) => {
    if (busy.current[i]) return;
    busy.current[i] = true;
    const t = ROWS[i].t,
      t0 = performance.now();
    const step = (now: number) => {
      const el = now - t0;
      let done = true;
      const next = t.split("").map((c, j) => {
        if (c === " ") return "";
        if (el > 350 + j * 70) return c;
        done = false;
        return CH[(Math.random() * CH.length) | 0];
      });
      setCells((s) => {
        const n = [...s];
        n[i] = next;
        return n;
      });
      if (!done) requestAnimationFrame(step);
      else {
        busy.current[i] = false;
        setFlipped((s) => {
          const n = [...s];
          n[i] = true;
          return n;
        });
      }
    };
    requestAnimationFrame(step);
    const r = refs.current[i]?.getBoundingClientRect();
    if (!r) return;
    const a = Array.from({ length: 4 }, (_, k) => ({
      id: Date.now() + i * 100 + k,
      x: r.left + 20 + Math.random() * (r.width - 40),
      y: r.top + r.height / 2,
      delay: k * 0.12,
    }));
    setArrows((s) => [...s, ...a]);
    setTimeout(
      () => setArrows((s) => s.filter((x) => !a.some((y) => y.id === x.id))),
      2000,
    );
  };
  const ringAll = (e: React.MouseEvent) => {
    e.preventDefault();
    setRing((r) => r + 1);
    ROWS.forEach((_, i) => setTimeout(() => flip(i), 500 + i * 700));
  };
  return (
    <section id="prizes" className={sec} style={secStyle}>
      <SectionTitle small="// LEADERBOARD">
        Ring the closing bell{" "}
        <span
          key={ring}
          className={`inline-block ${ring ? "dt-ring" : ""}`}
          style={{ transformOrigin: "50% 0", verticalAlign: "middle" }}
        >
          <Bell size={34} color="#ffc94a" />
        </span>
      </SectionTitle>
      <div className="grid gap-3" style={{ marginTop: 24 }}>
        {ROWS.map((r, i) => (
          <Reveal key={r.rank} delay={i * 0.08}>
            <div
              ref={(el) => {
                refs.current[i] = el;
              }}
              onClick={() => flip(i)}
              className="grid cursor-pointer select-none items-center gap-3 border bg-[#0e151b] p-3"
              style={{
                ...ln,
                borderRadius: 12,
                gridTemplateColumns: "54px 1fr",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <div
                className="mono grid place-items-center rounded-[10px] font-bold"
                style={{
                  height: 54,
                  fontSize: 22,
                  color: "#02150c",
                  background: r.cc,
                }}
              >
                {r.rank}
              </div>
              <div className="min-w-0">
                <h3
                  className="mb-1.5 font-bold tracking-[.04em]"
                  style={{ fontSize: 17 }}
                >
                  {r.title}
                  <span
                    className="mono ml-2 font-medium"
                    style={{ fontSize: 11, color: r.cc }}
                  >
                    {r.tag}
                  </span>
                </h3>
                <div className="flex flex-wrap gap-[3px]">
                  {cells[i].map((c, j) => (
                    <i
                      key={j}
                      className="mono relative grid place-items-center rounded not-italic"
                      style={{
                        fontSize: "clamp(13px,3.9vw,18px)",
                        fontWeight: 600,
                        width: "1.15em",
                        height: "1.7em",
                        lineHeight: 1,
                        background: "linear-gradient(#1b252c 50%,#131b21 50%)",
                        color: flipped[i] ? "#ffc94a" : "#7f95a3",
                        boxShadow: "inset 0 -1px 0 #000",
                      }}
                    >
                      {c}
                      <span
                        className="absolute left-0 right-0 bg-black"
                        style={{ top: "50%", height: 1 }}
                      />
                    </i>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="text-[#7f95a3]" style={{ fontSize: 14, marginTop: 10 }}>
          Tap a row to flip its prize, or{" "}
          <a
            href="#prizes"
            onClick={ringAll}
            className="text-[#22e58a] underline"
          >
            ring the bell
          </a>{" "}
          to flip them all.
        </p>
      </Reveal>
      {arrows.map((a) => (
        <div
          key={a.id}
          className="mono dt-ar pointer-events-none fixed z-[60] font-bold text-[#22e58a]"
          style={{
            left: a.x,
            top: a.y,
            fontSize: 22,
            textShadow: "0 0 12px #22e58a",
            animationDelay: `${a.delay}s`,
          }}
        >
          ▲
        </div>
      ))}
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
      <SectionTitle small="// MARKET OPENS IN">Opening bell</SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="border bg-[#0e151b] px-1 py-4"
              style={{ ...ln, borderRadius: 10 }}
            >
              <b
                className="mono block font-semibold leading-none text-[#22e58a]"
                style={{ fontSize: "clamp(26px,9vw,46px)" }}
              >
                {v}
              </b>
              <small
                className="mono font-medium tracking-[.16em] text-[#7f95a3]"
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
          className="border border-[#22e58a] px-5 py-8 text-center"
          style={{
            borderRadius: 16,
            background:
              "radial-gradient(90% 90% at 50% 0,rgba(34,229,138,.16),transparent 70%),#0e151b",
          }}
        >
          <h2
            className="font-bold leading-[1.05]"
            style={{ fontSize: "clamp(26px,7.5vw,42px)" }}
          >
            Ready to trade?
          </h2>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#7f95a3]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Metamorphosis, the 25th edition of the IT
            department fest. Rules and prizes to be announced.
          </p>
          <a
            href="#register"
            className="dt-ping inline-block rounded-md px-6 py-3 font-semibold uppercase tracking-[.06em]"
            style={{ fontSize: 15, background: "#22e58a", color: "#02150c" }}
          >
            Open your account
          </a>
        </div>
      </Reveal>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="mono relative z-[2] px-5 pt-5 text-center text-[#7f95a3]"
      style={{ paddingBottom: 50, fontSize: 12 }}
    >
      Department of Information Technology · Bhavan’s College (Autonomous)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
