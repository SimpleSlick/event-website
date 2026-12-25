import { Calendar, MapPin, Clapperboard } from "lucide-react";
import Phone from "./reelPhone";
const btn =
  "inline-block rounded-full px-6 py-3.5 text-sm font-bold tracking-[.04em]";
export default function Hero() {
  return (
    <section
      className="relative z-[2] mx-auto flex flex-col items-center justify-center gap-7 px-5 pb-16 pt-24 text-center md:flex-row md:justify-between md:gap-12 md:px-12 md:text-left"
      style={{ maxWidth: 1080, minHeight: "100svh" }}
    >
      <div className="min-w-0">
        <div
          className="font-bold tracking-[.3em] text-[#2de2ff]"
          style={{ fontSize: 12 }}
        >
          TECHMANIA 4.0 · CREATOR ARENA
        </div>
        <h1
          className="di my-2 font-bold leading-[1.05] tracking-[-.02em]"
          style={{ fontSize: "clamp(44px,10vw,104px)" }}
        >
          <span className="gt">Reel</span>
          <br />
          Making
        </h1>
        <div
          className="mx-auto font-medium text-[#9d90b0] md:mx-0"
          style={{ fontSize: "clamp(17px,4.6vw,22px)", maxWidth: "30ch" }}
        >
          Shoot it. Cut it.{" "}
          <b className="font-medium text-[#f5eefc]">Make it scroll-stopping.</b>
        </div>
        <div className="my-5 flex flex-wrap justify-center gap-3 md:justify-start">
          <a
            href="#register"
            className={`${btn} rm-ping text-white`}
            style={{ background: "linear-gradient(120deg,#ff2d8a,#ff8a2d)" }}
          >
            Start creating
          </a>
          <a
            href="#edit"
            className={`${btn} border-2 border-[#2de2ff] text-[#2de2ff]`}
          >
            Try the editor
          </a>
        </div>
        <div
          className="flex flex-wrap justify-center gap-2 font-medium text-[#9d90b0] md:justify-start"
          style={{ fontSize: 14 }}
        >
          {[
            [Calendar, "19 Jan 2027"],
            [MapPin, "Bhavan’s College"],
            [Clapperboard, "Solo or team: TBA"],
          ].map(([Icon, label]: any) => (
            <span
              key={label}
              className="flex items-center gap-1.5 rounded-full border bg-white/[.03] px-3 py-1"
              style={{ borderColor: "rgba(255,45,138,.3)" }}
            >
              <Icon size={14} />
              {label}
            </span>
          ))}
        </div>
      </div>
      <Phone />
    </section>
  );
}
