import { useEffect, useRef, useState } from "react";
import { LEVELS } from "../../data/talentData";
import Reveal, { SectionTitle, sec, secStyle } from "./talentReveal";
type Conf = { id: number; e: string; left: number; d: number; delay: number };

export default function ClapMeter() {
  const [lv, setLv] = useState(0);
  const [buzz, setBuzz] = useState(false);
  const [conf, setConf] = useState<Conf[]>([]);
  const busy = useRef(false);
  useEffect(() => {
    const t = setInterval(() => {
      if (!busy.current) setLv((v) => Math.max(0, v - 2));
    }, 200);
    return () => clearInterval(t);
  }, []);
  const clap = () => {
    if (busy.current) return;
    const next = Math.min(100, lv + 8);
    setLv(next);
    if (next >= 100) {
      busy.current = true;
      setBuzz(true);
      const c = Array.from({ length: 28 }, (_, i) => ({
        id: Date.now() + i,
        e: ["🎉", "✨", "⭐", "🎊", "🌟"][i % 5],
        left: Math.random() * 96,
        d: 1.6 + Math.random() * 1.8,
        delay: Math.random() * 0.7,
      }));
      setConf(c);
      setTimeout(() => setConf([]), 4000);
      setTimeout(() => {
        setBuzz(false);
        setLv(0);
        busy.current = false;
      }, 2700);
    }
  };
  return (
    <section id="clap" className={sec} style={secStyle}>
      <SectionTitle small="// MAKE SOME NOISE">
        Hit the golden buzzer
      </SectionTitle>
      <Reveal>
        <div
          className="relative overflow-hidden border px-5 py-7 text-center"
          style={{
            marginTop: 24,
            borderColor: "rgba(255,61,154,.35)",
            borderRadius: 24,
            background:
              "radial-gradient(80% 90% at 50% 0,rgba(255,61,154,.2),transparent 70%),#1a0d2a",
          }}
        >
          <div
            className="di text-[#ffd25a]"
            style={{ fontSize: 18, minHeight: 26 }}
          >
            {LEVELS[Math.min(4, Math.floor(lv / 20))]}
          </div>
          <div
            className="mx-auto overflow-hidden rounded-xl bg-white/[.08]"
            style={{ height: 20, maxWidth: 420, margin: "18px auto" }}
          >
            <i
              className="block h-full"
              style={{
                width: `${lv}%`,
                background: "linear-gradient(90deg,#38e8ff,#ffd25a,#ff3d9a)",
                transition: "width .15s",
              }}
            />
          </div>
          <button
            onClick={clap}
            aria-label="Clap"
            className="rounded-full border-0 transition active:translate-y-1.5"
            style={{
              width: 110,
              height: 110,
              fontSize: 50,
              background: "linear-gradient(140deg,#ff3d9a,#ff7a3d)",
              boxShadow: "0 8px 0 #8a1450,0 14px 30px #000a",
              touchAction: "manipulation",
            }}
          >
            👏
          </button>
          <p className="mb-0 mt-3.5 text-[#a592bd]">
            Tap fast to fill the clap-o-meter.
          </p>
          {buzz && (
            <div
              className="th-bz di absolute inset-0 grid place-items-center text-center"
              style={{
                background:
                  "radial-gradient(circle,rgba(255,210,90,.95),rgba(255,122,61,.92))",
                color: "#2a0a00",
                fontSize: "clamp(26px,8vw,44px)",
                lineHeight: 1.1,
                pointerEvents: "none",
              }}
            >
              <div>
                GOLDEN BUZZER!
                <br />
                YOU’RE THROUGH 🌟
              </div>
            </div>
          )}
        </div>
      </Reveal>
      {conf.map((c) => (
        <div
          key={c.id}
          className="th-cf pointer-events-none fixed z-[60]"
          style={{
            left: `${c.left}%`,
            top: -30,
            fontSize: 26,
            animationDuration: `${c.d}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          {c.e}
        </div>
      ))}
    </section>
  );
}
