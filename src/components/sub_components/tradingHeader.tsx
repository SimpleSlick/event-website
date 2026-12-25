import { useMemo } from "react";
import { SYMBOLS } from "../../data/TradingData";
export default function Header() {
  const tape = useMemo(() => {
    const items: { s: string; up: boolean; v: string }[] = [];
    for (let k = 0; k < 2; k++)
      SYMBOLS.forEach((s, i) =>
        items.push({
          s,
          up: (i + k) % 3 !== 1,
          v: (Math.random() * 4 + 0.2).toFixed(2),
        }),
      );
    return [...items, ...items];
  }, []);
  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-2.5 backdrop-blur md:px-12"
        style={{ background: "linear-gradient(#070b0ef2,#070b0e00)" }}
      >
        <a
          href="#top"
          className="font-bold tracking-[.06em]"
          style={{ fontSize: 16 }}
        >
          TECH<b className="text-[#22e58a]">MANIA</b> 4.0
        </a>
        <div
          className="mono flex items-center gap-2 rounded-md border px-3 py-1 font-medium text-[#22e58a]"
          style={{
            borderColor: "rgba(34,229,138,.25)",
            background: "#000a",
            fontSize: 12,
          }}
        >
          <i className="dt-blink h-2 w-2 rounded-full bg-[#22e58a]" />
          MARKET OPEN
        </div>
      </header>
      <div
        aria-hidden
        className="mono relative z-[3] overflow-hidden whitespace-nowrap border-y bg-black/60 font-medium"
        style={{
          marginTop: 62,
          borderColor: "rgba(34,229,138,.25)",
          fontSize: 13,
        }}
      >
        <div className="dt-tape inline-block py-2">
          {tape.map((t, i) => (
            <span key={i} className="mx-[18px]">
              {t.s}{" "}
              <b style={{ color: t.up ? "#22e58a" : "#ff4d5e" }}>
                {t.up ? "▲ " : "▼ "}
                {t.v}%
              </b>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
