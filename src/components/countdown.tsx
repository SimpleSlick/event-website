import { useEffect, useState } from "react";
import { site } from "../data/site";
import Reveal from "./reveal";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const target = new Date(site.festDateISO).getTime();
  const diff = Math.max(0, target - Date.now());

  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor(diff / 3_600_000) % 24,
    minutes: Math.floor(diff / 60_000) % 60,
    seconds: Math.floor(diff / 1_000) % 60,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hrs", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="text-xs tracking-[0.4em] text-gold-deep">COUNTDOWN</p>
        <h2 className="gold-text mt-3 font-display text-4xl leading-tight md:text-6xl">
          The countdown begins
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          The transformation starts on {site.festDateLabel} at {site.venue}.
        </p>
      </Reveal>

      <Reveal delay={150}>
        <div className="mt-10 grid grid-cols-4 overflow-hidden rounded-[2rem] border border-line bg-gradient-to-br from-white/10 to-white/[0.02] px-2 py-8 text-center backdrop-blur md:px-6 md:py-12">
          {units.map((unit, index) => (
            <div
              key={unit.label}
              className={index > 0 ? "border-l border-line" : ""}
            >
              <span
                key={unit.value}
                className="animate-fade-up block font-display text-4xl text-cream tabular-nums md:text-7xl"
              >
                {pad(unit.value)}
              </span>
              <small className="mt-2 block text-[10px] tracking-[0.3em] text-muted uppercase md:text-xs">
                {unit.label}
              </small>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}