import { useEffect, useState } from "react";
const CODE = [
  "def total_marks(scores):",
  "    total = 0",
  "    for i in range(1, len(scores)):",
  "        total += scores[i]",
  "    return total",
];
const FIX = "    for i in range(len(scores)):";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export default function DebugTerminal() {
  const [lines, setLines] = useState<string[]>(["", "", "", "", ""]);
  const [phase, setPhase] = useState<"typing" | "bad" | "good">("typing");
  const [out, setOut] = useState(0);
  useEffect(() => {
    let dead = false;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const type = async (idx: number, text: string, sp: number) => {
      for (let i = 0; i <= text.length; i++) {
        if (dead) return;
        setLines((p) => p.map((l, j) => (j === idx ? text.slice(0, i) : l)));
        if (!reduce) await sleep(sp);
      }
    };
    (async () => {
      for (;;) {
        if (dead) return;
        setLines(["", "", "", "", ""]);
        setPhase("typing");
        setOut(0);
        for (let i = 0; i < CODE.length; i++) await type(i, CODE[i], 16);
        await sleep(600);
        if (dead) return;
        setOut(1);
        setPhase("bad");
        await sleep(2400);
        if (dead) return;
        setPhase("typing");
        await type(2, FIX, 28);
        setPhase("good");
        setOut(2);
        await sleep(3600);
        if (reduce || dead) return;
      }
    })();
    return () => {
      dead = true;
    };
  }, []);
  return (
    <div
      aria-hidden
      className="mt-7 overflow-hidden rounded-2xl border bg-[#0c131d] md:mt-0"
      style={{
        borderColor: "rgba(63,217,255,.2)",
        boxShadow: "0 20px 60px #0008,0 0 40px rgba(63,217,255,.08)",
      }}
    >
      <div
        className="mono flex items-center gap-[7px] border-b bg-[#0a1018] px-3.5 py-2.5 text-xs text-[#7e92a6]"
        style={{ borderColor: "rgba(63,217,255,.2)" }}
      >
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff4d5e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#39ff88]" />
        <span className="ml-2">bug_hunt.py</span>
      </div>
      <div
        className="mono overflow-x-auto px-3.5 pb-1.5 pt-4 leading-[1.8]"
        style={{ fontSize: "clamp(12px,3.3vw,15px)", minHeight: 170 }}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              minHeight: "1.8em",
              textDecoration:
                i === 2 && phase === "bad"
                  ? "underline wavy #ff4d5e 1px"
                  : "none",
              textUnderlineOffset: 5,
            }}
            className={`whitespace-pre border-l-[3px] pl-2 transition-colors duration-500 ${i === 2 && phase === "bad" ? "border-[#ff4d5e] bg-[rgba(255,77,94,.14)]" : i === 2 && phase === "good" ? "border-[#39ff88] bg-[rgba(57,255,136,.12)]" : "border-transparent"}`}
          >
            {l}
            {i === 2 && phase !== "typing" && (
              <span className={`bh-bug ${phase === "good" ? "fly" : ""}`}>
                {phase === "good" ? "🦋" : "🐛"}
              </span>
            )}
          </div>
        ))}
      </div>
      <div
        className="mono border-t border-dashed px-3.5 pb-4 pt-2 leading-[1.7] text-[#7e92a6]"
        style={{
          fontSize: "clamp(12px,3.3vw,14px)",
          borderColor: "rgba(63,217,255,.2)",
          minHeight: 78,
        }}
      >
        $ python test.py
        {out >= 1 && (
          <>
            <br />
            <span className="text-[#ff4d5e]">
              ✖ AssertionError: expected 18, got 13
            </span>
          </>
        )}
        {out >= 2 && (
          <>
            <br />
            <span className="text-[#39ff88]">
              ✔ 3/3 tests passed. Bug evolved.
            </span>
          </>
        )}
      </div>
    </div>
  );
}
