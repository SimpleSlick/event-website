import { Calendar, MapPin, Users } from "lucide-react";
import MapHud from "./bgmiMapHud";
const btn =
  "btnclip inline-block px-6 py-3.5 font-bold uppercase tracking-[.14em]";
export default function Hero() {
  return (
    <section
      className="relative mx-auto flex w-full flex-col justify-center overflow-hidden px-5 pb-16 pt-24 md:grid md:items-center md:gap-10 md:px-12 md:py-24"
      style={{
        zIndex: 2,
        maxWidth: 1080,
        minHeight: "100svh",
        gridTemplateColumns: "1.1fr .9fr",
      }}
    >
      <div className="min-w-0">
        <div
          className="font-bold tracking-[.3em] text-[#ffb21a]"
          style={{ fontSize: 13 }}
        >
          TECHMANIA 4.0 · ESPORTS
        </div>
        <h1
          className="st my-2 leading-[.86] tracking-[.01em]"
          style={{
            fontSize: "clamp(72px,12vw,170px)", // was 30vw/210px, too wide for half column
            textShadow: "4px 4px 0 #ff7a1a,0 0 40px rgba(255,178,26,.25)",
          }}
        >
          BGMI
        </h1>
        <div
          className="font-bold uppercase leading-[1.1] tracking-[.08em]"
          style={{ fontSize: "clamp(20px,6vw,30px)" }}
        >
          Battle <b className="text-[#ffb21a]">Arena</b> · Squad vs Squad
        </div>
        <div className="mt-2 text-[#8c9078]" style={{ fontSize: 18 }}>
          Drop. Loot. Survive. Win the dinner.
        </div>
        <div className="my-6 flex flex-wrap gap-3" style={{ fontSize: 16 }}>
          <a
            href="#register"
            className={`${btn} bg-pulse text-[#1a1000]`}
            style={{ background: "linear-gradient(110deg,#ffb21a,#ff7a1a)" }}
          >
            Squad up
          </a>
          <a
            href="#flow"
            className={`${btn} bg-white/[.05] text-[#ffb21a]`}
            style={{ boxShadow: "inset 0 0 0 1px #ffb21a" }}
          >
            Match flow
          </a>
        </div>
        <div
          className="flex flex-wrap gap-2 font-bold tracking-[.08em] text-[#8c9078]"
          style={{ fontSize: 14 }}
        >
          {[
            [Calendar, "19 JAN 2027"],
            [MapPin, "BHAVAN’S COLLEGE"],
            [Users, "SQUAD SIZE: TBA"],
          ].map(([Icon, label]: any) => (
            <span
              key={label}
              className="flex items-center gap-1.5 bg-white/[.03] px-2.5 py-1"
              style={{ borderLeft: "3px solid #ffb21a" }}
            >
              <Icon size={14} />
              {label}
            </span>
          ))}
        </div>
      </div>
      <MapHud />
    </section>
  );
}
