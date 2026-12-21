import { Calendar, MapPin, Users } from "lucide-react";
import DebugTerminal from "./DebugTerminal";
const btn = "mono inline-block rounded-xl px-6 py-3.5 text-sm font-semibold";
export default function Hero() {
  return (
    <section className="relative z-[2] mx-auto flex min-h-[100svh] max-w-[1080px] flex-col justify-center px-5 pb-[68px] pt-24 md:grid md:grid-cols-2 md:items-center md:gap-10 md:px-12 md:py-24">
      <div>
        <div className="mono text-xs font-semibold tracking-[.16em] text-[#3fd9ff]">
          TECHMANIA 4.0 · DEBUGGING EVENT
        </div>
        <h1
          className="my-3 font-bold leading-[1.05] tracking-[-.03em]"
          style={{ fontSize: "clamp(64px,22vw,150px)" }}
        >
          <span className="glitch" data-t="Bug">
            Bug
          </span>{" "}
          <em
            className="not-italic text-[#39ff88]"
            style={{ textShadow: "0 0 30px rgba(57,255,136,.5)" }}
          >
            Hunt
          </em>
        </h1>
        <div
          className="mb-8 font-medium text-[#7e92a6]"
          style={{ fontSize: "clamp(18px,5vw,26px)" }}
        >
          Find it. Fix it. <b className="font-medium text-[#39ff88]">Evolve.</b>
        </div>
        <div className="mb-7 flex flex-wrap items-center gap-4">
          <span className="relative inline-block">
            <span className="bh-ripple" />
            <span className="bh-ripple" style={{ animationDelay: ".8s" }} />
            <span className="bh-ripple" style={{ animationDelay: "1.6s" }} />
            <a
              href="#register"
              className={`${btn} relative bg-[#39ff88] text-[#03140a] transition hover:brightness-110 active:scale-95`}
              style={{
                boxShadow:
                  "0 0 24px rgba(57,255,136,.65), 0 0 60px rgba(57,255,136,.35)",
              }}
            >
              $ register --now
            </a>
          </span>

          <a
            href="#rounds"
            className={`${btn} group relative overflow-hidden border border-[#3fd9ff] text-[#3fd9ff] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#03141a] hover:shadow-[0_0_28px_rgba(63,217,255,.55)] active:scale-95`}
          >
            <span className="absolute inset-0 origin-left scale-x-0 bg-[#3fd9ff] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            <span className="relative">view rounds →</span>
          </a>
        </div>
        <div className="mono flex flex-wrap gap-2 text-[13px] text-[#7e92a6]">
          {[
            [Calendar, "19 Jan 2027"],
            [MapPin, "Bhavan’s College"],
            [Users, "Team size: TBA"],
          ].map(([Icon, label]: any) => (
            <span
              key={label}
              className="flex items-center gap-2 whitespace-nowrap rounded-[10px] border px-3.5 py-2.5 backdrop-blur-sm"
              style={{
                borderColor: "rgba(63,217,255,.45)",
                background: "rgba(63,217,255,.07)",
              }}
            >
              <Icon size={16} className="shrink-0 text-[#3fd9ff]" />
              {label}
            </span>
          ))}
        </div>
      </div>
      <DebugTerminal />
    </section>
  );
}
