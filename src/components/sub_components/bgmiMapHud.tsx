import { useEffect, useState } from "react";
import { Crosshair } from "lucide-react";
const NAMES = [
  "Null Pointers",
  "Byte Bandits",
  "404 Found",
  "Git Pushers",
  "Syntax Snipers",
  "Stack Smashers",
  "Butterfly Squad",
  "Dev Ops",
];
const WEAPONS = ["AKM", "M416", "Kar98k", "SCAR-L", "UMP45"];
type Kill = { id: number; a: string; w: string; b: string };
const COMPASS =
  "N · 10 · 20 · NE · 40 · 50 · E · 70 · 80 · SE · 100 · 110 · S · 130 · 140 · SW · 160 · 170 · W · 190 · 200 · NW · 220 · 230 · ";
export default function MapHud() {
  const [feed, setFeed] = useState<Kill[]>([]);
  useEffect(() => {
    const kill = () => {
      const a = NAMES[(Math.random() * NAMES.length) | 0],
        b = NAMES[(Math.random() * NAMES.length) | 0];
      if (a === b) return;
      const e = {
        id: Date.now() + Math.random(),
        a,
        w: WEAPONS[(Math.random() * WEAPONS.length) | 0],
        b,
      };
      setFeed((f) => [...f.slice(-2), e]);
      setTimeout(() => setFeed((f) => f.filter((x) => x.id !== e.id)), 4600);
    };
    kill();
    const t = setInterval(kill, 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      aria-hidden
      className="relative mt-7 w-full min-w-0 border bg-[#14170f] p-2.5 md:mt-0"
      style={{
        borderColor: "rgba(255,178,26,.28)",
        boxShadow: "0 20px 60px #000a",
      }}
    >
      <span
        className="absolute border-[#ffb21a]"
        style={{
          left: -3,
          top: -3,
          width: 22,
          height: 22,
          borderTop: "3px solid #ffb21a",
          borderLeft: "3px solid #ffb21a",
        }}
      />
      <span
        className="absolute"
        style={{
          right: -3,
          bottom: -3,
          width: 22,
          height: 22,
          borderBottom: "3px solid #ffb21a",
          borderRight: "3px solid #ffb21a",
        }}
      />
      <div
        className="relative overflow-hidden bg-[#1b2112]"
        style={{ aspectRatio: "1" }}
      >
        <svg
          viewBox="0 0 300 300"
          preserveAspectRatio="xMidYMid slice"
          className="block h-full w-full"
        >
          <defs>
            <pattern
              id="gr"
              width="30"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M30 0H0V30"
                fill="none"
                stroke="#ffffff14"
                strokeWidth="1"
              />
            </pattern>
            <mask id="mk">
              <rect width="300" height="300" fill="#fff" />
              <circle cx="150" cy="160" r="130" fill="#000">
                <animate
                  attributeName="r"
                  values="130;130;88;88;54;54;130"
                  keyTimes="0;.12;.3;.46;.64;.9;1"
                  dur="24s"
                  repeatCount="indefinite"
                />
              </circle>
            </mask>
          </defs>
          <rect width="300" height="300" fill="#222a15" />
          <path
            d="M0 220C60 190 90 250 150 230S250 180 300 210V300H0Z"
            fill="#2b351b"
          />
          <path
            d="M40 60C80 30 130 60 150 40S230 20 260 70 230 120 190 100 110 130 70 110Z"
            fill="#303b1e"
          />
          <path
            d="M0 140C70 120 120 150 180 140S260 110 300 130"
            fill="none"
            stroke="#3a6ea5"
            strokeWidth="6"
            opacity=".7"
          />
          <rect width="300" height="300" fill="url(#gr)" />
          <rect
            width="300"
            height="300"
            fill="#3aa0ff"
            opacity=".28"
            mask="url(#mk)"
          />
          <circle
            cx="150"
            cy="160"
            r="130"
            fill="none"
            stroke="#fff"
            strokeWidth="1.5"
          >
            <animate
              attributeName="r"
              values="130;130;88;88;54;54;130"
              keyTimes="0;.12;.3;.46;.64;.9;1"
              dur="24s"
              repeatCount="indefinite"
            />
          </circle>
          <g fill="#ffb21a">
            <rect x="120" y="150" width="10" height="10" />
            <rect x="170" y="120" width="8" height="8" />
            <rect x="150" y="190" width="9" height="9" />
          </g>
          <g>
            <circle cx="140" cy="170" r="4" fill="#4cd964" />
            <circle cx="140" cy="170" r="4" fill="none" stroke="#4cd964">
              <animate
                attributeName="r"
                values="4;16"
                dur="1.6s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="1;0"
                dur="1.6s"
                repeatCount="indefinite"
              />
            </circle>
          </g>
          <circle cx="185" cy="140" r="3.5" fill="#ff3b3b">
            <animate
              attributeName="opacity"
              values="1;.2;1"
              dur=".9s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="110" cy="120" r="3.5" fill="#ff3b3b">
            <animate
              attributeName="opacity"
              values="1;.2;1"
              dur="1.3s"
              repeatCount="indefinite"
            />
          </circle>
          <path
            id="fp"
            d="M-20 40L320 250"
            fill="none"
            stroke="#ffffff55"
            strokeDasharray="4 5"
          />
          <text fontSize="18" textAnchor="middle">
            <animateMotion dur="14s" repeatCount="indefinite" rotate="0">
              <mpath href="#fp" />
            </animateMotion>
            ✈
          </text>
        </svg>
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            zIndex: 2,
            background:
              "linear-gradient(#fff4,#fff4) center/100% 1px no-repeat,linear-gradient(#fff4,#fff4) center/1px 100% no-repeat",
          }}
        />
        <span
          className="pointer-events-none absolute border-2 border-[#ff3b3b]"
          style={{
            left: "50%",
            top: "50%",
            width: 72,
            height: 72,
            margin: -36,
            zIndex: 2,
            transform: "rotate(45deg)",
            animation: "bgLock 1.8s ease-in-out infinite",
          }}
        />
        <div
          className="pointer-events-none absolute grid gap-1 font-bold"
          style={{ left: 8, top: 8, right: 8, fontSize: 12, zIndex: 3 }}
        >
          {feed.map((k) => (
            <div
              key={k.id}
              className="w-fit max-w-full bg-black/70 px-2 py-[3px]"
              style={{
                borderLeft: "3px solid #ff3b3b",
                animation: "bgFeed 4.5s forwards",
              }}
            >
              {k.a} <em className="not-italic text-[#ffb21a]">[{k.w}]</em> {k.b}
            </div>
          ))}
        </div>
      </div>
      <div
        className="grid gap-1.5 px-1 pb-0.5 pt-2.5 font-bold tracking-[.12em]"
        style={{ fontSize: 12 }}
      >
        {[
          ["HEALTH", "linear-gradient(90deg,#4cd964,#b6ff4d)", "0s"],
          ["ARMOR", "linear-gradient(90deg,#3aa0ff,#9fd6ff)", "-2s"],
        ].map(([label, bg, delay]) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-[#8c9078]" style={{ width: 54 }}>
              {label}
            </span>
            <div className="h-2 flex-1 overflow-hidden bg-white/[.08]">
              <i
                className="block h-full"
                style={{
                  background: bg,
                  animation: `bgHp 7s ease-in-out ${delay} infinite alternate`,
                }}
              />
            </div>
          </div>
        ))}
        <div
          className="flex items-center justify-between text-[#ffb21a]"
          style={{ fontSize: 15 }}
        >
          <span className="flex items-center gap-1.5">
            <Crosshair size={15} /> KILLS 07
          </span>
          <span>AMMO 30 / 120</span>
        </div>
      </div>
      <div
        className="mt-2.5 overflow-hidden whitespace-nowrap border bg-black/60 font-bold tracking-[.3em] text-[#ffb21a]"
        style={{ borderColor: "rgba(255,178,26,.28)", fontSize: 12 }}
      >
        <div
          className="inline-block py-1"
          style={{ animation: "bgCompass 18s linear infinite" }}
        >
          {COMPASS}
          {COMPASS}
        </div>
      </div>
    </div>
  );
}
