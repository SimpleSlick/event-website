import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { FLOW, CRITERIA, REELS, TARGET } from "../../data/ReelData";
import Reveal, { SectionTitle, sec, secStyle } from "./reelReveal";
const ln = { borderColor: "rgba(255,45,138,.3)" };
export function Flow() {
  return (
    <section id="how" className={sec} style={secStyle}>
      <SectionTitle small="// THE FLOW">
        From idea to <span className="gt">upload</span>
      </SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {FLOW.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <div
              className="relative h-full border py-5 pr-5"
              style={{
                ...ln,
                borderRadius: 20,
                paddingLeft: 74,
                background: "linear-gradient(160deg,#1d1230,#130c1f)",
              }}
            >
              <div
                className="rm-bn absolute grid h-11 w-11 place-items-center rounded-[14px]"
                style={{
                  left: 16,
                  top: 16,
                  background: "linear-gradient(120deg,#ff2d8a,#ff8a2d)",
                  animationDelay: `${i * 0.4}s`,
                }}
              >
                <s.icon size={22} />
              </div>
              <h3 className="di font-bold" style={{ fontSize: 16 }}>
                {s.title}
              </h3>
              <p className="mb-0 mt-1.5 text-[#9d90b0]">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
export function Judge() {
  return (
    <section id="judge" className={sec} style={secStyle}>
      <SectionTitle small="// JUDGING">
        What makes a <span className="gt">viral</span> reel
      </SectionTitle>
      <div
        className="grid grid-cols-2 gap-3 md:grid-cols-4"
        style={{ marginTop: 24 }}
      >
        {CRITERIA.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div
              className="h-full border bg-white/[.02] p-4"
              style={{ ...ln, borderRadius: 16 }}
            >
              <c.icon size={28} color="#ff2d8a" />
              <b className="di mb-0.5 mt-1.5 block" style={{ fontSize: 14 }}>
                {c.title}
              </b>
              <p className="m-0 text-[#9d90b0]" style={{ fontSize: 14 }}>
                {c.text}
              </p>
              <span className="rm-shine mt-3 block h-1 rounded" />
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="text-[#9d90b0]" style={{ fontSize: 14, marginTop: 12 }}>
          Weights and rules to be announced.
        </p>
      </Reveal>
    </section>
  );
}
type Burst = { id: number; x: number; y: number; dx: number; delay: number };
export function Prizes() {
  const [playing, setPlaying] = useState<boolean[]>([false, false, false]);
  const [likes, setLikes] = useState([0, 0, 0]);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const tap = (i: number, e: React.MouseEvent) => {
    const b = Array.from({ length: 6 }, (_, j) => ({
      id: Date.now() + j,
      x: e.clientX - 12,
      y: e.clientY - 12,
      dx: Math.random() * 100 - 50,
      delay: j * 0.07,
    }));
    setBursts((s) => [...s, ...b]);
    setTimeout(
      () => setBursts((s) => s.filter((x) => !b.some((y) => y.id === x.id))),
      1700,
    );
    setLikes((s) => {
      const n = [...s];
      n[i] += 1 + ((Math.random() * 8) | 0);
      return n;
    });
    if (!playing[i]) {
      setPlaying((s) => {
        const n = [...s];
        n[i] = true;
        return n;
      });
      setTimeout(
        () =>
          setPlaying((s) => {
            const n = [...s];
            n[i] = false;
            return n;
          }),
        3600,
      );
    }
  };
  return (
    <section id="prizes" className={sec} style={secStyle}>
      <SectionTitle small="// TRENDING NOW">
        Tap a reel to <span className="gt">play</span>
      </SectionTitle>
      <div
        className="rl -mx-5 flex gap-3.5 overflow-x-auto px-5 pb-2.5 pt-6 md:mx-0 md:justify-center md:overflow-visible md:px-0"
        style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {REELS.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08}>
            <div
              onClick={(e) => tap(i, e)}
              className="relative cursor-pointer select-none overflow-hidden"
              style={{
                flex: "0 0 62%",
                width: 230,
                maxWidth: 230,
                aspectRatio: "9/16",
                borderRadius: 26,
                border: `2px solid ${r.cc}`,
                scrollSnapAlign: "center",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <div
                className={`absolute inset-0 ${playing[i] ? "rm-scr-fast" : ""}`}
                style={{ background: r.bg, backgroundSize: "100% 220%" }}
              />
              <div className="absolute left-3 right-3 top-3 z-[3] h-[3px] overflow-hidden rounded bg-white/25">
                {playing[i] && (
                  <i className="rm-pf-fast block h-full bg-white" />
                )}
              </div>
              <div
                className="absolute left-3 top-6 z-[3] rounded-full font-bold tracking-[.14em]"
                style={{
                  background: "#0008",
                  padding: "3px 10px",
                  fontSize: 11,
                }}
              >
                {r.tag}
              </div>
              <div
                className="rm-bn absolute left-0 right-0 text-center"
                style={{
                  top: "26%",
                  fontSize: 70,
                  filter: "drop-shadow(0 6px 14px #0009)",
                }}
              >
                {r.big}
              </div>
              {!playing[i] && (
                <div
                  className="absolute left-0 right-0 text-center font-bold tracking-[.2em]"
                  style={{ bottom: "46%", fontSize: 11, opacity: 0.85 }}
                >
                  TAP TO PLAY
                </div>
              )}
              <div
                className="absolute bottom-3.5 left-3 z-[3] font-bold leading-[1.3]"
                style={{
                  right: 52,
                  fontSize: 13,
                  textShadow: "0 1px 6px #000a",
                }}
              >
                {r.title}
                <em
                  className="mt-1 block font-medium not-italic"
                  style={{ opacity: 0.9, minHeight: 34 }}
                >
                  {playing[i] ? r.t : ""}
                </em>
              </div>
              <div
                className="absolute bottom-4 right-2.5 z-[3] text-center font-bold"
                style={{ fontSize: 11 }}
              >
                <Heart
                  size={22}
                  className="mx-auto"
                  fill="#ff2d8a"
                  color="#ff2d8a"
                />
                {likes[i] > 999 ? (likes[i] / 1000).toFixed(1) + "K" : likes[i]}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      {bursts.map((b) => (
        <div
          key={b.id}
          className="rm-hp pointer-events-none fixed z-[60]"
          style={{
            left: b.x,
            top: b.y,
            fontSize: 26,
            ["--x" as any]: `${b.dx}px`,
            animationDelay: `${b.delay}s`,
          }}
        >
          ❤️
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
      <SectionTitle small="// GOING LIVE IN">Lights, camera…</SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="border bg-[#16101f] px-1 py-4"
              style={{ ...ln, borderRadius: 16 }}
            >
              <b
                className="di gt block font-bold leading-none"
                style={{ fontSize: "clamp(24px,8vw,44px)" }}
              >
                {v}
              </b>
              <small
                className="font-bold tracking-[.16em] text-[#9d90b0]"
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
          className="border-2 border-[#ff2d8a] px-5 py-8 text-center"
          style={{
            borderRadius: 26,
            background:
              "radial-gradient(90% 90% at 50% 0,rgba(255,45,138,.25),transparent 70%),#16101f",
          }}
        >
          <h2
            className="di font-bold leading-[1.05]"
            style={{ fontSize: "clamp(24px,7vw,40px)" }}
          >
            Ready to go <span className="gt">viral</span>?
          </h2>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#9d90b0]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Metamorphosis, the 25th edition of the IT
            department fest. Rules and prizes to be announced.
          </p>
          <a
            href="#register"
            className="rm-ping inline-block rounded-full px-6 py-3.5 text-sm font-bold text-white"
            style={{ background: "linear-gradient(120deg,#ff2d8a,#ff8a2d)" }}
          >
            Register your reel
          </a>
        </div>
      </Reveal>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="relative z-[2] px-5 pt-5 text-center text-[#9d90b0]"
      style={{ paddingBottom: 50, fontSize: 13 }}
    >
      Department of Information Technology · Bhavan’s College (Autonomous)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
