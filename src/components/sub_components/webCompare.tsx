import { useState } from "react";
import Reveal, { SectionTitle, sec, secStyle } from "./webReveal";
function Ui({ off }: { off?: boolean }) {
  return (
    <>
      <div
        className="mono flex items-center gap-3 rounded-lg px-3 font-semibold"
        style={{
          fontSize: 11,
          paddingTop: 9,
          paddingBottom: off ? 13 : 9,
          background: off
            ? "linear-gradient(100deg,#2a1f6b,#3a2a7a)"
            : "linear-gradient(100deg,#2a1f6b,#4b2a8a)",
        }}
      >
        <b className="mr-auto">Metamorphosis</b>
        <span>Home</span>
        <span>Events</span>
        <em className="rounded-md bg-[#ff4fa3] px-2 py-1 not-italic">Join</em>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: "1.3fr 1fr" }}>
        <div className="relative rounded-xl bg-[#1b1740] p-3.5">
          <h5
            className="font-bold leading-[1.05]"
            style={{ fontSize: off ? 17 : 20 }}
          >
            Evolve beyond limits
          </h5>
          <p className="mb-3 mt-1.5 text-xs text-[#8a87aa]">
            Build · Code · Explore
          </p>
          <button
            className="mono font-semibold text-white"
            style={{
              fontSize: 11,
              padding: off ? "9px 11px" : "9px 16px",
              borderRadius: off ? 3 : 8,
              background: off ? "#ff7bb8" : "#ff4fa3",
              boxShadow: off ? "none" : "0 6px 20px rgba(255,79,163,.4)",
            }}
          >
            Join now
          </button>
          {off && (
            <>
              <span
                className="mono absolute font-semibold text-white"
                style={{
                  right: 8,
                  top: 10,
                  fontSize: 10,
                  background: "#e5314e",
                  padding: "2px 6px",
                  borderRadius: 5,
                  zIndex: 2,
                }}
              >
                font −3px
              </span>
              <span
                className="mono absolute font-semibold text-white"
                style={{
                  left: 12,
                  bottom: 6,
                  fontSize: 10,
                  background: "#e5314e",
                  padding: "2px 6px",
                  borderRadius: 5,
                  zIndex: 2,
                }}
              >
                #ff7bb8 ≠ #ff4fa3
              </span>
            </>
          )}
        </div>
        <div
          className="grid place-items-center"
          style={{
            borderRadius: off ? 4 : 14,
            fontSize: 54,
            background: off
              ? "linear-gradient(140deg,#8b6bff,#5ab0c0)"
              : "linear-gradient(140deg,#8b6bff,#2de2ff)",
          }}
        >
          🦋
        </div>
      </div>
    </>
  );
}
export default function Compare() {
  const [p, setP] = useState(50);
  const lay = "absolute inset-0 grid gap-3 p-4";
  const layStyle = { gridTemplateRows: "auto 1fr" } as const;
  return (
    <section id="compare" className={sec} style={secStyle}>
      <SectionTitle small="// DIFF VIEW">Every pixel gets judged</SectionTitle>
      <Reveal>
        <p className="text-[#8a87aa]" style={{ maxWidth: "52ch" }}>
          Drag the slider. The left side is the target; the right side is a
          clone that’s a little off. The red tags show what costs points.
        </p>
      </Reveal>
      <Reveal>
        <div
          className="relative mt-6 select-none overflow-hidden border"
          style={{
            height: 320,
            borderColor: "rgba(139,107,255,.3)",
            borderRadius: 16,
            touchAction: "pan-y",
          }}
        >
          <div className={lay} style={{ ...layStyle, background: "#0f0d24" }}>
            <Ui off />
          </div>
          <div
            className={lay}
            style={{
              ...layStyle,
              background: "#15122f",
              clipPath: `inset(0 ${100 - p}% 0 0)`,
            }}
          >
            <Ui />
          </div>
          <span
            className="mono absolute font-semibold text-[#b6ff4d]"
            style={{
              top: 10,
              left: 10,
              zIndex: 4,
              fontSize: 11,
              padding: "4px 9px",
              borderRadius: 8,
              background: "#000a",
            }}
          >
            TARGET
          </span>
          <span
            className="mono absolute font-semibold text-[#ff4fa3]"
            style={{
              top: 10,
              right: 10,
              zIndex: 4,
              fontSize: 11,
              padding: "4px 9px",
              borderRadius: 8,
              background: "#000a",
            }}
          >
            YOUR CLONE
          </span>
          <div
            className="absolute bottom-0 top-0"
            style={{
              left: `${p}%`,
              width: 2,
              marginLeft: -1,
              background: "#2de2ff",
              zIndex: 5,
              boxShadow: "0 0 14px #2de2ff",
            }}
          >
            <span
              className="absolute grid place-items-center rounded-full bg-[#2de2ff] font-bold text-[#04141a]"
              style={{
                top: "50%",
                left: "50%",
                width: 34,
                height: 34,
                margin: -17,
              }}
            >
              ↔
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={p}
            onChange={(e) => setP(+e.target.value)}
            aria-label="Compare target and clone"
            className="absolute inset-0 m-0 h-full w-full cursor-ew-resize opacity-0"
            style={{ zIndex: 6 }}
          />
        </div>
      </Reveal>
    </section>
  );
}
