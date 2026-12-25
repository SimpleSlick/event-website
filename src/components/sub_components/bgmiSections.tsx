import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { STAGES, POINTS, TIPS, CRATES, TARGET } from "../../data/bgmiData";
import Reveal, { SectionTitle, sec, secStyle } from "./bgmiReaveal";
const ln = "rgba(255,178,26,.28)";
export function Flow() {
  return (
    <section id="flow" className={sec} style={secStyle}>
      <SectionTitle small="// MATCH FLOW">
        Three drops to the dinner
      </SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {STAGES.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08}>
            <div
              className="clip relative h-full overflow-hidden border p-5"
              style={{
                borderColor: ln,
                borderLeft: `4px solid ${s.color}`,
                background: "linear-gradient(160deg,#171b10,#0f120b)",
              }}
            >
              <span
                className="bg-shine pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(105deg,transparent 40%,rgba(255,178,26,.1) 50%,transparent 60%)",
                  transform: "translateX(-120%)",
                  animationDelay: `${i * 2}s`,
                }}
              />
              <span
                className="st absolute"
                style={{
                  right: 14,
                  top: 6,
                  fontSize: 54,
                  color: "rgba(255,178,26,.12)",
                }}
              >
                {s.n}
              </span>
              <h3 className="st" style={{ fontSize: 24 }}>
                {s.title}{" "}
                <span
                  className="font-bold tracking-[.2em]"
                  style={{
                    fontSize: 12,
                    color: s.color,
                    fontFamily: "Rajdhani,sans-serif",
                  }}
                >
                  · {s.rarity}
                </span>
              </h3>
              <p className="mb-0 mt-2 text-[#8c9078]">{s.text}</p>
              <span
                className="mt-2.5 inline-block px-2 py-0.5 font-bold tracking-[.2em] text-[#1a1000]"
                style={{ fontSize: 12, background: s.color }}
              >
                {s.tag}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function Points() {
  return (
    <section id="points" className={sec} style={secStyle}>
      <SectionTitle small="// SCORING (SAMPLE)">Placement + kills</SectionTitle>
      <Reveal>
        <div
          className="border bg-[#14170f]"
          style={{ marginTop: 24, borderColor: ln }}
        >
          {POINTS.map((p, i) => (
            <div
              key={p.label}
              className="grid items-center gap-2.5 px-3.5 py-2 font-bold"
              style={{
                gridTemplateColumns: "70px 1fr 40px",
                fontSize: 15,
                borderBottom:
                  i < POINTS.length - 1 ? "1px solid #ffffff10" : "none",
              }}
            >
              <span className="text-[#8c9078]">{p.label}</span>
              <div className="h-2.5 bg-white/[.06]">
                <motion.i
                  className="block h-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${p.w}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{
                    background: p.red
                      ? "#ff3b3b"
                      : "linear-gradient(90deg,#7d8f45,#ffb21a)",
                  }}
                />
              </div>
              <b className="text-right text-[#ffb21a]">{p.val}</b>
            </div>
          ))}
        </div>
      </Reveal>
      <p className="mt-2.5 text-[#8c9078]" style={{ fontSize: 14 }}>
        Sample points. The final scoring, map and rules will be announced.
      </p>
    </section>
  );
}
export function Airdrop() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState("Tap to open the airdrop");
  const [pop, setPop] = useState(0);
  const crack = () => {
    setOpen(true);
    setPop((p) => p + 1);
    setTip(TIPS[(Math.random() * TIPS.length) | 0]);
  };
  return (
    <section id="airdrop" className={sec} style={secStyle}>
      <SectionTitle small="// AIRDROP">Tap the crate</SectionTitle>
      <Reveal>
        <div
          className="clip border border-dashed px-5 py-6 text-center"
          style={{
            marginTop: 24,
            borderColor: ln,
            background:
              "radial-gradient(70% 90% at 50% 0,rgba(58,160,255,.12),transparent 70%)",
          }}
        >
          <div
            key={pop}
            data-noshoot
            onClick={crack}
            className="inline-block cursor-pointer select-none leading-none"
            style={{
              fontSize: 76,
              transformOrigin: "top",
              animation: open ? "bgPop .6s" : "bgHang 3s ease-in-out infinite",
            }}
          >
            {open ? "🎁" : "📦"}
          </div>
          <div
            className="mt-3 font-bold text-[#ffb21a]"
            style={{ fontSize: 20, minHeight: 30 }}
          >
            {tip}
          </div>
          {open && (
            <button
              onClick={() => {
                setOpen(false);
                setTip("Tap to open the airdrop");
              }}
              className="mt-1.5 border border-[#ffb21a] bg-transparent px-5 py-2 font-bold tracking-[.16em] text-[#ffb21a]"
              style={{ fontSize: 14 }}
            >
              CALL ANOTHER DROP
            </button>
          )}
        </div>
      </Reveal>
    </section>
  );
}
export function Loot() {
  const [state, setState] = useState<string[]>(CRATES.map(() => "idle"));
  const open = (i: number) => {
    if (state[i] !== "idle") return;
    setState((s) => s.map((x, j) => (j === i ? "shaking" : x)));
    setTimeout(
      () => setState((s) => s.map((x, j) => (j === i ? "open" : x))),
      550,
    );
  };
  return (
    <section id="loot" className={sec} style={secStyle}>
      <SectionTitle small="// LOOT DROP">Crack the crates</SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 24 }}>
        {CRATES.map((c, i) => (
          <Reveal key={c.rank} delay={i * 0.08} y={-50}>
            <div
              data-noshoot
              onClick={() => open(i)}
              className="clip relative h-full cursor-pointer select-none overflow-hidden border px-3 py-5 text-center"
              style={{
                borderColor: c.color,
                background: "linear-gradient(180deg,#10130b,#181c10)",
              }}
            >
              <span
                className="pointer-events-none absolute"
                style={{
                  left: "50%",
                  bottom: -40,
                  width: 300,
                  height: 300,
                  marginLeft: -150,
                  opacity: state[i] === "open" ? 0.45 : 0,
                  transition: "opacity .5s",
                  animation: "bgSpin 8s linear infinite",
                  animationPlayState:
                    state[i] === "open" ? "running" : "paused",
                  WebkitMaskImage:
                    "radial-gradient(closest-side,#000,transparent)",
                  maskImage: "radial-gradient(closest-side,#000,transparent)",
                  background: `conic-gradient(from 0deg at 50% 50%,transparent,${c.color} 5%,transparent 10%,transparent 20%,${c.color} 25%,transparent 30%,transparent 45%,${c.color} 50%,transparent 55%,transparent 70%,${c.color} 75%,transparent 80%)`,
                }}
              />
              <div
                className="relative font-bold tracking-[.24em]"
                style={{ zIndex: 2, fontSize: 13, color: c.color }}
              >
                {c.rank}
              </div>
              <div
                className="relative grid place-items-center"
                style={{ height: 130 }}
              >
                <span
                  className="absolute top-0"
                  style={{
                    fontSize: 34,
                    zIndex: 2,
                    transformOrigin: "top",
                    animation: "bgSway2 3s ease-in-out infinite alternate",
                  }}
                >
                  🪂
                </span>
                <span
                  className="relative"
                  style={{
                    zIndex: 2,
                    fontSize: 60,
                    marginTop: 34,
                    filter: `drop-shadow(0 0 14px ${c.color})`,
                    animation: state[i] === "shaking" ? "bgShake .5s" : "none",
                  }}
                >
                  {state[i] === "open" ? c.icon : "📦"}
                </span>
              </div>
              <div
                className="st relative mt-1.5"
                style={{ zIndex: 2, minHeight: 64, fontSize: 22 }}
              >
                {state[i] === "open" ? (
                  <>
                    {c.prize}
                    <small
                      className="mt-1 block font-bold tracking-[.2em]"
                      style={{
                        fontSize: 13,
                        color: c.color,
                        fontFamily: "Rajdhani,sans-serif",
                      }}
                    >
                      {c.tier} · ₹ TBA
                    </small>
                  </>
                ) : (
                  <>
                    ? ? ?
                    <small
                      className="mt-1 block font-bold tracking-[.2em]"
                      style={{
                        fontSize: 13,
                        color: c.color,
                        fontFamily: "Rajdhani,sans-serif",
                      }}
                    >
                      TAP TO OPEN
                    </small>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div style={{ marginTop: 18 }}>
          <button
            onClick={() => setState(CRATES.map(() => "idle"))}
            className="btnclip bg-pulse px-6 py-3.5 font-bold uppercase tracking-[.14em] text-[#1a1000]"
            style={{
              background: "linear-gradient(110deg,#ffb21a,#ff7a1a)",
              fontSize: 16,
            }}
          >
            Call new drop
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
      <SectionTitle small="// DROP TIME">Plane takes off in</SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="clip border bg-[#14170f] px-1 py-3.5"
              style={{ borderColor: ln }}
            >
              <b
                className="st block leading-none text-[#ffb21a]"
                style={{ fontSize: "clamp(30px,10vw,54px)" }}
              >
                {v}
              </b>
              <small
                className="font-bold tracking-[.2em] text-[#8c9078]"
                style={{ fontSize: 12 }}
              >
                {l}
              </small>
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div
          className="clip px-4 py-8 text-center"
          style={{
            marginTop: 60,
            borderTop: "3px solid #ffb21a",
            borderBottom: "3px solid #ffb21a",
            background:
              "repeating-linear-gradient(135deg,#ffb21a10 0 10px,transparent 10px 20px)",
          }}
        >
          <div
            className="inline-block"
            style={{
              fontSize: 56,
              animation: "bgBounce 1.4s ease-in-out infinite",
            }}
          >
            🍗
          </div>
          <SectionTitle center>
            <span className="text-[#ffb21a]">
              Winner Winner
              <br />
              Chicken Dinner
            </span>
          </SectionTitle>
          <p className="mt-2.5 text-[#8c9078]" style={{ fontSize: 14 }}>
            Prizes to be announced.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
export function Register() {
  return (
    <section id="register" className={sec} style={secStyle}>
      <Reveal>
        <div className="clip border border-[#ffb21a] bg-[#14170f] px-5 py-7 text-center">
          <SectionTitle center>Ready to drop?</SectionTitle>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#8c9078]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Metamorphosis, the 25th edition of the IT
            department fest.
          </p>
          <a
            href="#register"
            className="btnclip bg-pulse inline-block px-6 py-3.5 font-bold uppercase tracking-[.14em] text-[#1a1000]"
            style={{
              background: "linear-gradient(110deg,#ffb21a,#ff7a1a)",
              fontSize: 16,
            }}
          >
            Register your squad
          </a>
        </div>
      </Reveal>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="relative px-5 pt-5 text-center tracking-[.06em] text-[#8c9078]"
      style={{ zIndex: 2, paddingBottom: 50, fontSize: 14 }}
    >
      DEPARTMENT OF INFORMATION TECHNOLOGY · BHAVAN’S COLLEGE (AUTONOMOUS)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
