import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { ROUNDS, TAGS, TRACKS, TARGET } from "../../data/talentData";
import Reveal, { SectionTitle, sec, secStyle } from "./talentReveal";
const ln = { borderColor: "rgba(255,61,154,.35)" };
export function Rounds() {
  return (
    <section id="rounds" className={sec} style={secStyle}>
      <SectionTitle small="// THE LINEUP">
        Three rounds to the spotlight
      </SectionTitle>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {ROUNDS.map((r, i) => (
          <Reveal key={r.title} delay={i * 0.08}>
            <div
              className="relative h-full overflow-hidden border py-5 pr-5"
              style={{
                ...ln,
                borderRadius: 20,
                paddingLeft: 78,
                background: "linear-gradient(160deg,#241240,#150a26)",
              }}
            >
              <div
                className="th-bn absolute grid place-items-center rounded-full"
                style={{
                  left: 16,
                  top: 16,
                  width: 46,
                  height: 46,
                  background: "linear-gradient(135deg,#ff3d9a,#ff7a3d)",
                  boxShadow: "0 0 18px rgba(255,61,154,.55)",
                  animationDelay: `${i * 0.4}s`,
                }}
              >
                <r.icon size={22} />
              </div>
              <h3 className="di tracking-[.02em]" style={{ fontSize: 19 }}>
                {r.title}
              </h3>
              <p className="mb-0 mt-1.5 text-[#a592bd]">{r.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="flex flex-wrap gap-2" style={{ marginTop: 22 }}>
          {TAGS.map((t) => (
            <span
              key={t.label}
              className="th-fl flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-bold"
              style={{
                borderColor: t.color,
                color: t.color,
                fontSize: 13,
                animationDelay: t.delay,
              }}
            >
              <t.icon size={15} />
              {t.label}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
export function Prizes() {
  const [on, setOn] = useState<boolean[]>([false, false, false]);
  return (
    <section id="prizes" className={sec} style={secStyle}>
      <SectionTitle small="// THE TOP 3 TRACKS">
        Press play to reveal
      </SectionTitle>
      <div className="grid gap-4 md:grid-cols-3" style={{ marginTop: 26 }}>
        {TRACKS.map((t, i) => (
          <Reveal key={t.n} delay={i * 0.08}>
            <div
              onClick={() =>
                setOn((s) => {
                  const n = [...s];
                  n[i] = !n[i];
                  return n;
                })
              }
              className="grid cursor-pointer select-none items-center gap-4 border p-5 md:justify-items-center md:text-center"
              style={{
                ...ln,
                borderRadius: 20,
                background: "linear-gradient(160deg,#241240,#150a26)",
                gridTemplateColumns: "130px 1fr",
                WebkitTapHighlightColor: "transparent",
              }}
            >
              <div
                className={`th-vn relative ${on[i] ? "th-vn-on" : ""}`}
                style={{
                  width: 130,
                  height: 130,
                  borderRadius: "50%",
                  background:
                    "repeating-radial-gradient(circle,#0a0a0a 0 3px,#1d1d1d 3px 5px)",
                  boxShadow: "0 8px 24px #000a",
                }}
              >
                <span
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(transparent,rgba(255,255,255,.14),transparent 25%,transparent 50%,rgba(255,255,255,.14),transparent 75%)",
                  }}
                />
                <b
                  className="di absolute left-1/2 top-1/2 grid place-items-center rounded-full"
                  style={{
                    width: 48,
                    height: 48,
                    margin: -24,
                    background: t.cc,
                    color: "#1a0d00",
                    fontSize: 22,
                  }}
                >
                  {t.n}
                </b>
              </div>
              <div className="min-w-0">
                <h3 className="di" style={{ fontSize: 18, color: t.cc }}>
                  {t.title}
                </h3>
                <div
                  className="text-[#a592bd]"
                  style={{ fontSize: 14, marginTop: 2 }}
                >
                  {t.tp}
                </div>
                <div
                  className="mt-2 flex items-center gap-1 font-bold md:justify-center"
                  style={{
                    fontSize: 17,
                    minHeight: 26,
                    opacity: on[i] ? 1 : 0.4,
                    transition: "all .5s",
                  }}
                >
                  {on[i] ? (
                    t.rw
                  ) : (
                    <>
                      <Play size={15} /> Tap to play
                    </>
                  )}
                </div>
                <div
                  className="mt-1.5 flex items-end gap-[3px] md:justify-center"
                  style={{
                    height: 18,
                    opacity: on[i] ? 1 : 0,
                    transition: "opacity .4s",
                  }}
                >
                  {[0, -0.2, -0.4, -0.1, -0.5].map((d) => (
                    <i
                      key={d}
                      className="th-eq block h-full"
                      style={{
                        width: 4,
                        background: t.cc,
                        transformOrigin: "bottom",
                        animationDuration: ".7s",
                        animationDelay: `${d}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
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
      <SectionTitle small="// CURTAIN UP IN">Show time</SectionTitle>
      <Reveal>
        <div
          className="grid grid-cols-4 gap-2 text-center"
          style={{ marginTop: 22 }}
        >
          {vals.map(([v, l]) => (
            <div
              key={l}
              className="border bg-[#1a0d2a] px-1 py-4"
              style={{ ...ln, borderRadius: 16 }}
            >
              <b
                className="di block leading-none text-[#ff3d9a]"
                style={{
                  fontSize: "clamp(28px,9vw,50px)",
                  textShadow: "0 0 18px rgba(255,61,154,.5)",
                }}
              >
                {v}
              </b>
              <small
                className="font-bold tracking-[.16em] text-[#a592bd]"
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
          className="border-2 border-[#ff3d9a] px-5 py-8 text-center"
          style={{
            borderRadius: 24,
            background:
              "radial-gradient(90% 90% at 50% 0,rgba(255,61,154,.25),transparent 70%),#1a0d2a",
          }}
        >
          <h2
            className="di leading-[1.02] text-[#ffd25a]"
            style={{
              fontSize: "clamp(28px,8vw,46px)",
              textShadow: "0 0 24px rgba(255,210,90,.45)",
            }}
          >
            Ready for the stage?
          </h2>
          <p
            className="mx-auto mb-5 mt-2.5 text-[#a592bd]"
            style={{ maxWidth: "44ch" }}
          >
            Part of TechMania 4.0: Metamorphosis, the 25th edition of the IT
            department fest. Rules and prizes to be announced.
          </p>
          <a
            href="#register"
            className="di th-ping inline-block rounded-full px-6 py-3.5 text-white"
            style={{
              fontSize: 15,
              background: "linear-gradient(110deg,#ff3d9a,#ff7a3d)",
            }}
          >
            Register to audition
          </a>
        </div>
      </Reveal>
    </section>
  );
}
export function Footer() {
  return (
    <footer
      className="relative z-[2] px-5 pt-5 text-center text-[#a592bd]"
      style={{ paddingBottom: 50, fontSize: 13 }}
    >
      Department of Information Technology · Bhavan’s College (Autonomous)
      <br />
      25 years of evolution. A future of transformation.
    </footer>
  );
}
