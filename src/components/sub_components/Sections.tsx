import { useEffect, useState, useRef } from "react";
import { ROUNDS, PRIZES, TARGET } from "../../data/debug_data";
import Reveal, { SectionTitle } from "./Reveal";

const sec = "relative mx-auto px-5 md:px-12";
const secStyle = {
  zIndex: 2,
  maxWidth: 1080,
  paddingTop: 68,
  paddingBottom: 68,
} as const;

const bhGlass = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(8,20,18,0.32) 55%, rgba(4,10,14,0.38) 100%)",
  backdropFilter: "blur(28px) saturate(140%)",
  WebkitBackdropFilter: "blur(28px) saturate(140%)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.18), 0 1px 24px -1px rgba(0,0,0,0.10)",
} as const;

const scan = (color: string, i: number) =>
  ({
    background: `linear-gradient(90deg,transparent,${color},transparent)`,
    transform: "translateX(-100%)",
    animationDelay: `${i * 1.6}s`,
    height: 2,
  }) as const;

export function Rounds() {
  return (
    <section id="rounds" className={sec} style={secStyle}>
      <SectionTitle small="// 3 LEVELS">
        Every bug gets its metamorphosis
      </SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {ROUNDS.map((r, i) => (
          <Reveal key={r.tag} delay={i * 0.08}>
            <div
              className="relative h-full overflow-hidden py-5 pr-5"
              style={{ ...bhGlass, borderRadius: 18, paddingLeft: 74 }}
            >
              <div
                className="bh-scan absolute left-0 right-0 top-0"
                style={scan(r.color, i)}
              />
              <div
                className="bh-float absolute grid h-11 w-11 place-items-center rounded-xl"
                style={{ ...bhGlass, left: 18, top: 18 }}
              >
                <r.icon size={22} color={r.color} />
              </div>
              <h3 className="font-bold leading-[1.05]" style={{ fontSize: 22 }}>
                <span className="mono mr-2 text-xs font-semibold text-[#3fd9ff]">
                  {r.tag}
                </span>
                {r.title}
              </h3>
              <p
                className="mb-0 mt-1.5 text-[#a9bfd2]"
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

type MergeState = "idle" | "merging" | "done";
type Fly = { id: number; x: number; y: number; dx: number; delay: number };

export function Prizes() {
  const [states, setStates] = useState<MergeState[]>(PRIZES.map(() => "idle"));
  const [flies, setFlies] = useState<Fly[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const merge = (i: number) => {
    setStates((s) => {
      if (s[i] !== "idle") return s;
      const next = [...s];
      next[i] = "merging";
      return next;
    });
    setTimeout(() => {
      setStates((s) => {
        if (s[i] !== "merging") return s;
        const next = [...s];
        next[i] = "done";
        return next;
      });
      const r = cardRefs.current[i]?.getBoundingClientRect();
      if (!r) return;
      const burst: Fly[] = Array.from({ length: 7 }, (_, j) => ({
        id: Date.now() + i * 100 + j,
        x: r.left + r.width * (0.2 + Math.random() * 0.6),
        y: r.top + r.height / 2,
        dx: Math.random() * 120 - 60,
        delay: j * 0.08,
      }));
      setFlies((f) => [...f, ...burst]);
      setTimeout(
        () =>
          setFlies((f) => f.filter((x) => !burst.some((b) => b.id === x.id))),
        2800,
      );
    }, 1150);
  };

  const mergeAll = () =>
    PRIZES.forEach((_, i) => setTimeout(() => merge(i), i * 900));

  return (
    <section id="prizes" className={sec} style={secStyle}>
      <SectionTitle small="// BOUNTIES">Merge your reward</SectionTitle>
      <div className="mt-6 grid gap-3.5 md:grid-cols-3">
        {PRIZES.map((p, i) => {
          const state = states[i];
          return (
            <Reveal key={p.title} delay={i * 0.08}>
              <div
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="relative h-full overflow-hidden"
                style={{
                  ...bhGlass,
                  borderRadius: 14,
                  border: `1px solid ${p.color}`,
                  padding: "16px 16px 16px 20px",
                  transition: "box-shadow .5s",
                  boxShadow:
                    state === "done"
                      ? `inset 0 1px 0 rgba(255,255,255,0.18), 0 0 34px -6px ${p.color}`
                      : bhGlass.boxShadow,
                }}
              >
                <span
                  className="absolute bottom-0 left-0 top-0"
                  style={{ width: 4, background: p.color }}
                />
                <span
                  className="mono font-semibold tracking-[.14em]"
                  style={{ fontSize: 11, color: p.color }}
                >
                  {p.severity}
                </span>
                <h3
                  className="flex items-center gap-2 font-bold leading-[1.05]"
                  style={{ fontSize: 20, margin: "6px 0 10px" }}
                >
                  <p.icon size={20} color={p.color} />
                  {p.title}
                </h3>

                <pre
                  className="mono whitespace-pre-wrap text-[#7e92a6]"
                  style={{ margin: "0 0 12px", fontSize: 13, lineHeight: 1.7 }}
                >
                  {state === "done" ? (
                    <>
                      {"- prize: "}
                      <s>██████</s>
                      {"\n+ prize: "}
                      <i
                        className="not-italic"
                        style={{
                          color: "#39ff88",
                          background: "rgba(57,255,136,.12)",
                          padding: "0 4px",
                        }}
                      >
                        ₹ TBA
                      </i>
                      {" + goodies\n+ status: "}
                      <b style={{ color: "#39ff88" }}>merged ✔</b>
                    </>
                  ) : (
                    <>
                      {"- prize: "}
                      <i
                        className="not-italic"
                        style={{
                          background: "#ffffff18",
                          color: "transparent",
                          filter: "blur(3px)",
                          userSelect: "none",
                          padding: "0 4px",
                        }}
                      >
                        ₹ 00,000
                      </i>
                      {"\n+ status: open"}
                    </>
                  )}
                </pre>

                <button
                  onClick={() => merge(i)}
                  className="mono rounded-lg font-semibold text-[#03140a] transition active:scale-95"
                  style={{
                    background: p.color,
                    padding: "10px 16px",
                    fontSize: 13,
                  }}
                >
                  {state === "idle"
                    ? "git merge"
                    : state === "merging"
                      ? "merging…"
                      : "merged ✔"}
                </button>

                <div
                  className="overflow-hidden"
                  style={{
                    height: 4,
                    background: "#ffffff14",
                    marginTop: 12,
                    borderRadius: 4,
                  }}
                >
                  <i
                    className="block h-full"
                    style={{
                      width: state === "idle" ? "0%" : "100%",
                      background: p.color,
                      transition: "width 1.1s",
                    }}
                  />
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.25}>
        <div style={{ marginTop: 16 }}>
          <button
            onClick={mergeAll}
            className="mono rounded-lg bg-[#39ff88] font-semibold text-[#03140a] transition active:scale-95"
            style={{ padding: "10px 16px", fontSize: 13 }}
          >
            git merge --all
          </button>
        </div>
      </Reveal>

      {flies.map((f) => (
        <div
          key={f.id}
          className="bh-bfl pointer-events-none fixed"
          style={{
            left: f.x,
            top: f.y,
            zIndex: 60,
            fontSize: 24,
            ["--x" as any]: `${f.dx}px`,
            animationDelay: `${f.delay}s`,
          }}
        >
          🦋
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
      <SectionTitle small="// deploy_in">Compile starts soon</SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="px-1 py-4"
              style={{ ...bhGlass, borderRadius: 14 }}
            >
              <b
                className="mono block font-semibold leading-none text-[#39ff88]"
                style={{
                  fontSize: "clamp(28px,9vw,48px)",
                  textShadow: "0 0 18px rgba(57,255,136,.4)",
                }}
              >
                {v}
              </b>
              <small
                className="mono tracking-[.14em] text-[#7e92a6]"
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
          className="px-5 py-7 text-center"
          style={{
            ...bhGlass,
            borderRadius: 22,
            border: "1px solid rgba(57,255,136,0.55)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 70px rgba(57,255,136,0.12)",
          }}
        >
          <h2
            className="font-bold leading-[1.05]"
            style={{ fontSize: "clamp(28px,7.5vw,44px)" }}
          >
            Ready to squash some bugs?
          </h2>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#a9bfd2]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Metamorphosis, the 25th edition of the IT
            department fest.
          </p>
          <a
            href="#register"
            className="mono bh-ping inline-block rounded-xl bg-[#39ff88] px-6 py-3.5 text-sm font-semibold text-[#03140a]"
          >
            $ scan_or_tap_to_register
          </a>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer
      className="mono relative px-5 pt-5 text-center text-xs text-[#7e92a6]"
      style={{ zIndex: 2, paddingBottom: 60 }}
    >
      Department of Information Technology · Bhavan’s College (Autonomous)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
