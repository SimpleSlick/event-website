import { useEffect, useMemo, useState } from "react";
import { Calendar, MapPin, Wallet } from "lucide-react";
const btn =
  "inline-block rounded-md px-6 py-3 font-semibold uppercase tracking-[.06em]";
export default function Hero() {
  const [w, setW] = useState(1200);
  useEffect(() => {
    const f = () => setW(innerWidth);
    f();
    addEventListener("resize", f);
    return () => removeEventListener("resize", f);
  }, []);
  const candles = useMemo(
    () =>
      Array.from({ length: Math.ceil(w / 22) + 2 }, (_, i) => ({
        left: i * 22,
        height: 30 + Math.random() * 150,
        up: Math.random() > 0.45,
        d: 1.5 + Math.random() * 3,
        delay: -Math.random() * 3,
      })),
    [w],
  );
  return (
    <section
      className="relative z-[2] flex flex-col justify-center overflow-hidden px-5 pb-[70px] pt-10 md:px-12"
      style={{ minHeight: "calc(100svh - 100px)" }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-0 right-0"
        style={{ height: 200, opacity: 0.28 }}
      >
        {candles.map((c, i) => (
          <span
            key={i}
            className="dt-cn absolute bottom-0"
            style={{
              left: c.left,
              width: 10,
              height: c.height,
              background: c.up ? "#22e58a" : "#ff4d5e",
              animationDuration: `${c.d}s`,
              animationDelay: `${c.delay}s`,
            }}
          >
            <span
              className="absolute"
              style={{
                left: 4,
                width: 2,
                top: -14,
                bottom: -10,
                background: "inherit",
              }}
            />
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="dt-bull absolute z-[3]"
        style={{ bottom: 6, left: 0, fontSize: 38 }}
      >
        🐂
      </div>
      <div className="relative z-[2] mx-auto w-full" style={{ maxWidth: 1040 }}>
        <div
          className="mono font-medium tracking-[.24em] text-[#ffc94a]"
          style={{ fontSize: 12 }}
        >
          TECHMANIA 4.0 · VIRTUAL MARKET
        </div>
        <h1
          className="mb-2 mt-2.5 font-bold leading-[1.05] tracking-[-.02em]"
          style={{ fontSize: "clamp(52px,13vw,132px)" }}
        >
          Dummy{" "}
          <em
            className="not-italic text-[#22e58a]"
            style={{ textShadow: "0 0 36px rgba(34,229,138,.45)" }}
          >
            Trading
          </em>
        </h1>
        <div
          className="font-medium text-[#7f95a3]"
          style={{ fontSize: "clamp(18px,5vw,26px)" }}
        >
          Buy low. Sell high.{" "}
          <b className="font-medium text-[#e6f0f5]">
            Risk nothing but your pride.
          </b>
        </div>
        <div className="my-6 flex flex-wrap gap-3">
          <a
            href="#register"
            className={`${btn} dt-ping`}
            style={{ fontSize: 15, background: "#22e58a", color: "#02150c" }}
          >
            Open account
          </a>
          <a
            href="#sim"
            className={`${btn} border border-[#ffc94a] text-[#ffc94a]`}
            style={{ fontSize: 15 }}
          >
            Try the market
          </a>
        </div>
        <div
          className="mono flex flex-wrap gap-2 font-medium text-[#7f95a3]"
          style={{ fontSize: 13 }}
        >
          {[
            [Calendar, "19 JAN 2027"],
            [MapPin, "BHAVAN’S COLLEGE"],
            [Wallet, "VIRTUAL MONEY ONLY"],
          ].map(([Icon, label]: any) => (
            <span
              key={label}
              className="flex items-center gap-1.5 rounded-md border bg-white/[.02] px-2.5 py-1"
              style={{ borderColor: "rgba(34,229,138,.25)" }}
            >
              <Icon size={14} />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
