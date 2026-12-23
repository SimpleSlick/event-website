import { useEffect, useState } from "react";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import { FILTERS } from "../../data/ReelData";
export default function Phone() {
  const [filter, setFilter] = useState(0);
  const [sec, setSec] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSec((s) => (s + 1) % 16), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex flex-col items-center gap-3.5">
      <div
        aria-hidden
        className="relative overflow-hidden bg-black"
        style={{
          width: "min(62vw,250px)",
          aspectRatio: "9/16",
          borderRadius: 34,
          border: "6px solid #241a34",
          boxShadow: "0 30px 70px #000c,0 0 60px rgba(255,45,138,.28)",
        }}
      >
        <span
          className="absolute left-1/2 top-[7px] z-[6] bg-black"
          style={{ width: 56, height: 14, marginLeft: -28, borderRadius: 10 }}
        />
        <div
          className="rm-scr absolute inset-0"
          style={{
            background: "linear-gradient(160deg,#ff2d8a,#ff8a2d 45%,#7a3cff)",
            backgroundSize: "100% 220%",
            filter: FILTERS[filter][1],
            transition: "filter .5s",
          }}
        >
          <div
            className="rm-sun absolute left-1/2"
            style={{
              top: "38%",
              width: 84,
              height: 84,
              marginLeft: -42,
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 35% 30%,#fff6c8,#ffd25a 60%,#ff8a2d)",
              boxShadow: "0 0 50px 10px rgba(255,210,90,.55)",
            }}
          />
          <div
            className="absolute bottom-0"
            style={{
              left: "-10%",
              right: "-10%",
              height: "34%",
              background: "#1a0b33",
              borderRadius: "60% 60% 0 0/100% 100% 0 0",
            }}
          />
          <div
            className="rm-hill2 absolute bottom-0"
            style={{
              left: "20%",
              right: "-30%",
              height: "24%",
              background: "#2a0f4d",
              borderRadius: "60% 60% 0 0/100% 100% 0 0",
            }}
          />
        </div>
        <div className="absolute left-3 right-3 top-[26px] z-[5] flex gap-1">
          {[0, -5, -10].map((d) => (
            <span
              key={d}
              className="h-[3px] flex-1 overflow-hidden rounded bg-white/30"
            >
              <i
                className="rm-pf block h-full bg-white"
                style={{ animationDelay: `${d}s` }}
              />
            </span>
          ))}
        </div>
        <div
          className="absolute left-3 top-10 z-[5] flex items-center gap-1.5 rounded-full font-bold"
          style={{ background: "#0007", padding: "3px 10px", fontSize: 11 }}
        >
          <i className="rm-blink h-2 w-2 rounded-full bg-[#ff2b2b]" />
          00:{String(sec).padStart(2, "0")}
        </div>
        <div
          className="absolute bottom-[70px] right-2.5 z-[5] grid gap-3.5 text-center font-bold"
          style={{ fontSize: 11 }}
        >
          {[
            [Heart, "24K"],
            [MessageCircle, "812"],
            [Share2, "Share"],
          ].map(([Icon, label]: any) => (
            <div key={label}>
              <Icon
                size={22}
                className="mx-auto"
                style={{ filter: "drop-shadow(0 2px 4px #0008)" }}
              />
              {label}
            </div>
          ))}
        </div>
        <div
          className="absolute bottom-4 left-3 z-[5] font-bold leading-[1.3]"
          style={{ right: 56, fontSize: 12, textShadow: "0 1px 6px #000a" }}
        >
          @techmania4.0
          <b className="rm-ty block overflow-hidden whitespace-nowrap">
            POV: you nailed the transition ✨
          </b>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {FILTERS.map(([label], i) => (
          <button
            key={label}
            onClick={() => setFilter(i)}
            className="rounded-full border px-3.5 py-1.5 font-bold transition active:scale-95"
            style={{
              fontSize: 13,
              borderColor: i === filter ? "transparent" : "rgba(255,45,138,.3)",
              background:
                i === filter
                  ? "linear-gradient(120deg,#ff2d8a,#ff8a2d)"
                  : "#ffffff0d",
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
