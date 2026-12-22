import { Calendar, MapPin, Users } from "lucide-react";
import BrowserDemo from "./webBrowserDemo";
const btn = "mono inline-block rounded-xl px-6 py-3.5 text-sm font-semibold";
export default function Hero() {
  return (
    <section
      className="relative mx-auto flex w-full flex-col justify-center overflow-hidden px-5 pb-16 pt-24 md:grid md:items-center md:gap-10 md:px-12 md:py-24"
      style={{
        zIndex: 2,
        maxWidth: 1080,
        minHeight: "100svh",
        gridTemplateColumns: "1fr 1fr",
      }}
    >
      <div className="min-w-0">
        <div className="mono text-xs font-semibold tracking-[.16em] text-[#2de2ff]">
          TECHMANIA 4.0 · WEB EVENT
        </div>
        <h1
          className="mb-2 mt-3 font-bold leading-[1.05] tracking-[-.03em]"
          style={{ fontSize: "clamp(46px,7vw,84px)" }}
        >
          Web{" "}
          <em
            className="not-italic"
            style={{
              background: "linear-gradient(100deg,#8b6bff,#ff4fa3)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Replication
          </em>
        </h1>
        <div
          className="text-[#8a87aa]"
          style={{ fontSize: "clamp(18px,5vw,24px)" }}
        >
          See it. Build it.{" "}
          <b className="font-medium text-[#b6ff4d]">
            Match it pixel for pixel.
          </b>
        </div>
        <div className="my-6 flex flex-wrap gap-3">
          <a
            href="#register"
            className={`${btn} wr-ping text-white`}
            style={{ background: "linear-gradient(110deg,#8b6bff,#ff4fa3)" }}
          >
            register →
          </a>
          <a
            href="#rounds"
            className={`${btn} border border-[#2de2ff] text-[#2de2ff]`}
          >
            view rounds
          </a>
        </div>
        <div className="mono flex flex-wrap gap-2 text-sm text-[#8a87aa]">
          {[
            [Calendar, "19 Jan 2027"],
            [MapPin, "Bhavan’s College"],
            [Users, "Team size: TBA"],
          ].map(([Icon, label]: any) => (
            <span
              key={label}
              className="flex items-center gap-1.5 rounded-lg border bg-white/[.02] px-2.5 py-1"
              style={{ borderColor: "rgba(139,107,255,.3)" }}
            >
              <Icon size={14} />
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-10 w-full min-w-0 md:mt-0">
        <BrowserDemo />
      </div>
    </section>
  );
}