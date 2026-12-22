import { useEffect, useState } from "react";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export default function BrowserDemo() {
  const [stage, setStage] = useState(0);
  const [match, setMatch] = useState(0);
  useEffect(() => {
    let dead = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = (to: number) => {
      const from = match;
      const t0 = performance.now();
      const step = (t: number) => {
        if (dead) return;
        const k = Math.min(1, (t - t0) / 1000);
        setMatch(Math.round(from + (to - from) * k));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    (async () => {
      for (;;) {
        if (dead) return;
        setStage(0);
        count(12);
        await sleep(2200);
        if (dead) return;
        setStage(1);
        count(58);
        await sleep(2200);
        if (dead) return;
        setStage(2);
        count(100);
        await sleep(4200);
        if (reduce || dead) return;
      }
    })();
    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const k = (extra: React.CSSProperties = {}): React.CSSProperties => ({
    borderRadius: 10,
    transition: "all 1s",
    border: "1.5px dashed rgba(255,255,255,.35)",
    color: "transparent",
    background: "transparent",
    ...(stage >= 1
      ? { borderStyle: "solid", background: "rgba(255,255,255,.09)" }
      : {}),
    ...(stage >= 2 ? { borderColor: "transparent", color: "#fff" } : {}),
    ...extra,
  });
  return (
    <div
      aria-hidden
      className="relative mt-7 overflow-hidden border bg-[#13112b] md:mt-0"
      style={{
        borderColor: "rgba(139,107,255,.3)",
        borderRadius: 16,
        boxShadow: "0 24px 60px #0009,0 0 50px rgba(139,107,255,.18)",
      }}
    >
      <div
        className="flex items-center gap-2 border-b bg-[#0e0c22] px-3.5 py-2.5"
        style={{ borderColor: "rgba(139,107,255,.3)" }}
      >
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff4fa3]" />
        <i
          className="h-2.5 w-2.5 rounded-full"
          style={{ background: "#ffc857" }}
        />
        <i className="h-2.5 w-2.5 rounded-full bg-[#b6ff4d]" />
        <span className="mono ml-2 flex-1 rounded-full bg-white/[.05] px-3 py-1 text-xs text-[#8a87aa]">
          target-site.com
        </span>
      </div>
      <div className="relative grid gap-3 p-3.5" style={{ minHeight: 290 }}>
        <div
          className="wr-cursor pointer-events-none absolute left-0 top-0"
          style={{ width: 22, height: 22, zIndex: 3 }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            style={{ filter: "drop-shadow(0 2px 6px #000a)" }}
          >
            <path
              d="M2 2l14 6-6 2-2 6z"
              fill="#fff"
              stroke="#0a0916"
              strokeWidth="1.2"
            />
          </svg>
          <em
            className="mono absolute bg-[#ff4fa3] font-semibold not-italic text-white"
            style={{
              left: 14,
              top: 16,
              fontSize: 10,
              padding: "2px 6px",
              borderRadius: 6,
            }}
          >
            you
          </em>
        </div>
        <div
          className="mono flex items-center gap-2.5 px-3 py-2 font-semibold"
          style={{
            ...k(
              stage >= 2
                ? { background: "linear-gradient(100deg,#2a1f6b,#4b2a8a)" }
                : {},
            ),
            fontSize: 11,
          }}
        >
          <b className="mr-auto" style={{ fontSize: 13 }}>
            Metamorphosis
          </b>
          <span>Home</span>
          <span>Events</span>
          <span>Join</span>
        </div>
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: "1.3fr 1fr" }}
        >
          <div
            className="p-3"
            style={k(stage >= 2 ? { background: "#1b1740" } : {})}
          >
            <h4
              className="font-bold leading-[1.05]"
              style={{ fontSize: "clamp(18px,5vw,26px)" }}
            >
              Evolve beyond limits
            </h4>
            <p className="mb-2.5 mt-1.5 text-xs">Build · Code · Explore</p>
            <button
              className="mono font-semibold"
              style={{
                borderRadius: 8,
                padding: "7px 14px",
                fontSize: 11,
                transition: "all 1s",
                border: "1.5px dashed rgba(255,255,255,.35)",
                color: "transparent",
                background: "transparent",
                ...(stage >= 2
                  ? {
                      background: "#ff4fa3",
                      borderColor: "#ff4fa3",
                      color: "#fff",
                      boxShadow: "0 6px 20px rgba(255,79,163,.4)",
                    }
                  : {}),
              }}
            >
              Join now
            </button>
          </div>
          <div
            className="grid place-items-center"
            style={{
              ...k(
                stage >= 2
                  ? { background: "linear-gradient(140deg,#8b6bff,#2de2ff)" }
                  : {},
              ),
              fontSize: "clamp(40px,12vw,64px)",
              minHeight: 110,
            }}
          >
            <span
              className={stage >= 2 ? "wr-float" : ""}
              style={{
                opacity: stage >= 2 ? 1 : 0,
                transform: stage >= 2 ? "none" : "scale(.2) rotate(-30deg)",
                transition: "all 1s .3s",
              }}
            >
              🦋
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {["#33256f", "#16526b", "#6b2252"].map((c) => (
            <div
              key={c}
              style={{ ...k(stage >= 2 ? { background: c } : {}), height: 52 }}
            />
          ))}
        </div>
      </div>
      <div
        className="mono flex items-center gap-2.5 border-t px-3.5 py-2.5 text-xs font-semibold text-[#8a87aa]"
        style={{ borderColor: "rgba(139,107,255,.3)" }}
      >
        <span>match</span>
        <div className="h-2 flex-1 overflow-hidden rounded-md bg-white/[.07]">
          <i
            className="block h-full"
            style={{
              width: `${match}%`,
              background: "linear-gradient(90deg,#2de2ff,#b6ff4d)",
              transition: "width 1s",
            }}
          />
        </div>
        <b className="text-right text-[#b6ff4d]" style={{ minWidth: 42 }}>
          {match}%
        </b>
      </div>
    </div>
  );
}
