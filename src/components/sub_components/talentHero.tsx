import { useMemo } from "react";
import { Calendar, MapPin, Drama, Mic } from "lucide-react";
const btn = "di inline-block rounded-full px-6 py-3.5 tracking-[.04em]";
const SPOTS = [
  { left: "6%", sc: "#ff3d9a", a: "-20deg", b: "14deg", d: "7s" },
  { left: "calc(50% - 75px)", sc: "#ffd25a", a: "16deg", b: "-16deg", d: "9s" },
  { right: "6%", sc: "#38e8ff", a: "20deg", b: "-12deg", d: "8s" },
];
export default function Hero() {
  const eq = useMemo(
    () =>
      Array.from({ length: 26 }, () => ({
        d: 0.5 + Math.random() * 0.9,
        delay: -Math.random() * 1.4,
      })),
    [],
  );
  return (
    <section
      className="relative flex flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 text-center"
      style={{ minHeight: "100svh", zIndex: 2 }}
    >
      {SPOTS.map((s, i) => (
        <i
          key={i}
          aria-hidden
          className="th-sp pointer-events-none absolute"
          style={{
            top: -10,
            left: (s as any).left,
            right: (s as any).right,
            width: 150,
            height: 560,
            zIndex: 1,
            background: `linear-gradient(${s.sc},transparent 85%)`,
            clipPath: "polygon(42% 0,58% 0,100% 100%,0 100%)",
            transformOrigin: "50% 0",
            mixBlendMode: "screen",
            opacity: 0.55,
            animationDuration: s.d,
            ["--a" as any]: s.a,
            ["--b" as any]: s.b,
          }}
        />
      ))}
      <div className="relative z-[2] flex flex-col items-center">
        <div
          className="font-bold tracking-[.3em] text-[#38e8ff]"
          style={{ fontSize: 13 }}
        >
          TECHMANIA 4.0 · THE STAGE
        </div>
        <h1
          className="di mb-1.5 mt-2.5 leading-[1.02]"
          style={{
            fontSize: "clamp(58px,15vw,150px)",
            background: "linear-gradient(180deg,#fff2c0,#ffd25a 45%,#ff3d9a)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 0 24px rgba(255,61,154,.5))",
          }}
        >
          Talent Hunt
        </h1>
        <div
          className="font-medium"
          style={{ fontSize: "clamp(18px,5vw,24px)", maxWidth: "30ch" }}
        >
          Your voice. Your moves. Your moment under the lights.
        </div>
        <div
          aria-hidden
          className="relative grid place-items-center"
          style={{ width: 130, height: 130, margin: "22px 0 4px" }}
        >
          {["#ff3d9a", "#ffd25a", "#38e8ff"].map((c, i) => (
            <i
              key={c}
              className="th-rp absolute inset-0 rounded-full border-2"
              style={{ borderColor: c, animationDelay: `${i}s`, opacity: 0 }}
            />
          ))}
          <Mic
            size={72}
            color="#ff3d9a"
            className="th-mic"
            style={{ filter: "drop-shadow(0 0 22px #ff3d9a)" }}
          />
        </div>
        <div
          aria-hidden
          className="flex items-end justify-center gap-1"
          style={{ height: 56, margin: "6px 0 4px" }}
        >
          {eq.map((b, i) => (
            <i
              key={i}
              className="th-eq block h-full rounded"
              style={{
                width: 7,
                background: "linear-gradient(#ff3d9a,#ffd25a)",
                transformOrigin: "bottom",
                animationDuration: `${b.d}s`,
                animationDelay: `${b.delay}s`,
              }}
            />
          ))}
        </div>
        <div className="my-5 flex flex-wrap justify-center gap-3">
          <a
            href="#register"
            className={`${btn} th-ping text-white`}
            style={{
              fontSize: 15,
              background: "linear-gradient(110deg,#ff3d9a,#ff7a3d)",
            }}
          >
            Audition now
          </a>
          <a
            href="#rounds"
            className={`${btn} border-2 border-[#38e8ff] text-[#38e8ff]`}
            style={{ fontSize: 15 }}
          >
            The rounds
          </a>
        </div>
        <div
          className="flex flex-wrap justify-center gap-2 font-medium text-[#a592bd]"
          style={{ fontSize: 14 }}
        >
          {[
            [Calendar, "19 Jan 2027"],
            [MapPin, "Bhavan’s College"],
            [Drama, "Solo or group: TBA"],
          ].map(([Icon, label]: any) => (
            <span
              key={label}
              className="flex items-center gap-1.5 rounded-full border bg-white/[.03] px-3 py-1"
              style={{ borderColor: "rgba(255,61,154,.35)" }}
            >
              <Icon size={14} />
              {label}
            </span>
          ))}
        </div>
      </div>
      {["th-cvl", "th-cvr"].map((c, i) => (
        <div
          key={c}
          aria-hidden
          className={`${c} pointer-events-none absolute bottom-0 top-0 z-[5]`}
          style={{
            width: "51%",
            left: i === 0 ? 0 : undefined,
            right: i === 1 ? 0 : undefined,
            background:
              "repeating-linear-gradient(90deg,#7d0f2b 0 22px,#a3153a 22px 34px,#5e0a20 34px 52px)",
            boxShadow: "inset 0 0 60px #000a",
          }}
        />
      ))}
    </section>
  );
}
