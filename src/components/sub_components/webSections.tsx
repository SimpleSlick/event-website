import { useEffect, useRef, useState } from "react";
import { ROUNDS, RULES, TARGET } from "../../data/webData";
import Reveal, { SectionTitle, sec, secStyle } from "./webReveal";
const ln = { borderColor: "rgba(139,107,255,.3)" };
export function Rounds() {
  return (
    <section id="rounds" className={sec} style={secStyle}>
      <SectionTitle small="// 3 STAGES">
        From wireframe to the real thing
      </SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {ROUNDS.map((r, i) => (
          <Reveal key={r.tag} delay={i * 0.08}>
            <div
              className="relative h-full overflow-hidden border py-5 pr-5"
              style={{
                ...ln,
                borderRadius: 18,
                paddingLeft: 74,
                background: "linear-gradient(160deg,#15122f,#0f0d24)",
              }}
            >
              <div
                className="wr-scan absolute left-0 right-0 top-0"
                style={{
                  height: 2,
                  background: `linear-gradient(90deg,transparent,${r.color},transparent)`,
                  transform: "translateX(-100%)",
                  animationDelay: `${i * 1.6}s`,
                }}
              />
              <div
                className="wr-float-icon absolute grid h-11 w-11 place-items-center rounded-xl"
                style={{ left: 18, top: 18, border: "1px dashed #8b6bff" }}
              >
                <r.icon size={22} color={r.color} />
              </div>
              <h3 className="font-bold leading-[1.05]" style={{ fontSize: 22 }}>
                <span className="mono mr-2 text-xs font-semibold text-[#ff4fa3]">
                  {r.tag}
                </span>
                {r.title}
              </h3>
              <p
                className="mb-0 mt-1.5 text-[#8a87aa]"
                style={{ fontSize: 15 }}
              >
                {r.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function Rules() {
  return (
    <section id="rules" className={sec} style={secStyle}>
      <SectionTitle small="// RULES.md">How it works</SectionTitle>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {RULES.map((r, i) => (
          <Reveal key={r.label} delay={i * 0.08}>
            <div
              className="h-full border bg-white/[.015] p-5"
              style={{ ...ln, borderRadius: 16 }}
            >
              <b className="mono mb-1.5 block text-xs font-semibold tracking-[.1em] text-[#b6ff4d]">
                {r.label}
              </b>
              <p className="m-0">
                {r.code ? (
                  <>
                    <code className="mono text-sm text-[#2de2ff]">
                      {r.body}
                    </code>
                    {r.note}
                  </>
                ) : (
                  r.body
                )}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Prizes() {
  const [rendered, setRendered] = useState<boolean[]>([false, false, false]);
  const [inspect, setInspect] = useState(false);
  const podiumRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const render = () => {
    timers.current.forEach(clearTimeout);
    setRendered([false, false, false]);
    [2, 0, 1].forEach((ix, k) => {
      timers.current.push(
        setTimeout(
          () =>
            setRendered((s) => {
              const next = [...s];
              next[ix] = true;
              return next;
            }),
          500 + k * 900
        )
      );
    });
  };

  useEffect(() => {
    const el = podiumRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          render();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.current.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const windows = [
    { medal: "🥈", rank: "2", dim: "2nd · 280×200", height: 200, bg: "linear-gradient(150deg,#4b3fb0,#2de2ff)", shadow: "none" },
    { medal: "👑", rank: "1", dim: "1st · 300×250", height: 250, bg: "linear-gradient(150deg,#8b6bff,#ff4fa3)", shadow: "0 0 40px rgba(255,79,163,.4)" },
    { medal: "🥉", rank: "3", dim: "3rd · 280×160", height: 160, bg: "linear-gradient(150deg,#6b2252,#b4531d)", shadow: "none" },
  ];

  return (
    <section id="prizes" className={sec} style={secStyle}>
      <SectionTitle small="// DEPLOY RESULTS">The winning builds</SectionTitle>

      <Reveal>
        <div
          ref={podiumRef}
          className="grid items-end gap-2.5"
          style={{ gridTemplateColumns: "1fr 1.1fr 1fr", marginTop: 24 }}
        >
          {windows.map((w, i) => (
            <div
              key={w.rank}
              className="relative flex flex-col overflow-hidden"
              style={{
                height: w.height,
                borderRadius: 12,
                border: rendered[i]
                  ? "1.5px dashed transparent"
                  : "1.5px dashed rgba(255,255,255,.35)",
                background: rendered[i] ? w.bg : "transparent",
                boxShadow: rendered[i] ? w.shadow : "none",
                outline: inspect ? "1px dashed #ff4fa3" : "none",
                outlineOffset: 3,
                transition: "all 1s",
              }}
            >
              <span
                className="mono absolute font-semibold text-white"
                style={{
                  right: 4, top: 4, fontSize: 10,
                  background: "#ff4fa3", padding: "1px 5px",
                  opacity: inspect ? 1 : 0,
                  transition: "opacity .3s",
                  zIndex: 2,
                }}
              >
                {w.dim}
              </span>
              <div className="flex gap-1" style={{ padding: "7px 8px" }}>
                {[0, 1, 2].map((d) => (
                  <i
                    key={d}
                    className="block rounded-full"
                    style={{ width: 7, height: 7, background: "#ffffff30" }}
                  />
                ))}
              </div>
              <div
                className="grid flex-1 place-items-center p-2 text-center"
                style={{
                  color: rendered[i] ? "#fff" : "transparent",
                  transition: "color .8s .5s",
                }}
              >
                <div>
                  <em className="block not-italic" style={{ fontSize: 24 }}>
                    {w.medal}
                  </em>
                  <b
                    className="mono block font-bold leading-none"
                    style={{ fontSize: "clamp(30px,10vw,54px)" }}
                  >
                    {w.rank}
                  </b>
                  <span className="mono font-semibold" style={{ fontSize: 12 }}>
                    ₹ TBA
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="flex flex-wrap gap-2.5" style={{ marginTop: 20 }}>
          <button
            onClick={() => setInspect((v) => !v)}
            className="mono rounded- border border-[#2de2ff] bg-transparent font-semibold text-[#2de2ff] transition active:scale-95"
            style={{ padding: "10px 16px", fontSize: 13 }}
          >
            inspect: {inspect ? "on" : "off"}
          </button>
          <button
            onClick={render}
            className="mono rounded- border border-[#2de2ff] bg-transparent font-semibold text-[#2de2ff] transition active:scale-95"
            style={{ padding: "10px 16px", fontSize: 13 }}
          >
            ↻ re-render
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
      <SectionTitle small="// render_in">The clock is ticking</SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="border bg-[#13112b] px-1 py-4"
              style={{ ...ln, borderRadius: 14 }}
            >
              <b
                className="mono block font-semibold leading-none text-[#ff4fa3]"
                style={{
                  fontSize: "clamp(28px,9vw,48px)",
                  textShadow: "0 0 18px rgba(255,79,163,.4)",
                }}
              >
                {v}
              </b>
              <small
                className="mono tracking-[.14em] text-[#8a87aa]"
                style={{ fontSize: 11 }}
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
          className="border px-5 py-7 text-center"
          style={{
            borderColor: "#8b6bff",
            borderRadius: 22,
            background:
              "radial-gradient(90% 90% at 50% 0,rgba(139,107,255,.22),transparent 70%),#13112b",
          }}
        >
          <h2
            className="font-bold leading-[1.05]"
            style={{ fontSize: "clamp(28px,7.5vw,44px)" }}
          >
            Ready to clone?
          </h2>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#8a87aa]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Metamorphosis, the 25th edition of the IT
            department fest.
          </p>
          <a
            href="#register"
            className="mono wr-ping inline-block rounded-xl px-6 py-3.5 text-sm font-semibold text-white"
            style={{ background: "linear-gradient(110deg,#8b6bff,#ff4fa3)" }}
          >
            scan or tap to register →
          </a>
        </div>
      </Reveal>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="mono relative px-5 pt-5 text-center text-xs text-[#8a87aa]"
      style={{ zIndex: 2, paddingBottom: 50 }}
    >
      Department of Information Technology · Bhavan’s College (Autonomous)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
