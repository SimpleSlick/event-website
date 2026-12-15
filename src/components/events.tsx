import {
  ArrowRight,
  Brain,
  Compass,
  Keyboard,
  LockKeyhole,
  Mic,
  Swords,
  type LucideIcon,
} from "lucide-react";
import { eventGroups, events, type FestEvent } from "../data/events";
import Reveal from "./reveal";

const icons: Record<FestEvent["icon"], LucideIcon> = {
  code: Keyboard,
  lock: LockKeyhole,
  brain: Brain,
  mic: Mic,
  compass: Compass,
  swords: Swords,
};

export default function Events() {
  return (
    <section id="events" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <p className="text-xs tracking-[0.4em] text-gold-deep">EVENTS</p>
        <h2 className="gold-text mt-3 font-display text-4xl leading-tight md:text-6xl">
          Choose your challenge
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Six worlds to enter. Pick your challenge and begin the
          transformation.
        </p>
      </Reveal>

      {eventGroups.map((group) => (
        <div key={group} className="mt-14">
          <Reveal>
            <h3 className="text-xs tracking-[0.35em] text-gold-deep uppercase">
              {group}
            </h3>
          </Reveal>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events
              .filter((event) => event.group === group)
              .map((event, index) => {
                const Icon = icons[event.icon];

                return (
                  <Reveal key={event.id} delay={index * 120}>
                    <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-gradient-to-br from-white/10 to-white/[0.02] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-gold-deep active:scale-[0.99]">
                      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-gold/15 to-transparent transition-transform duration-1000 group-hover:translate-x-[320%]" />

                      <div
                        className="animate-float grid h-14 w-14 place-items-center rounded-full border border-line bg-[radial-gradient(circle,rgba(200,149,90,0.25),transparent_70%)] text-gold"
                        style={{ animationDelay: `${index * 0.4}s` }}
                      >
                        <Icon size={26} />
                      </div>

                      <h4 className="mt-5 font-display text-3xl text-cream">
                        {event.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {event.description}
                      </p>

                      <a
                        href="#register"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-gold transition group-hover:gap-3"
                      >
                        Register
                        <ArrowRight size={16} />
                      </a>
                    </article>
                  </Reveal>
                );
              })}
          </div>
        </div>
      ))}
    </section>
  );
}
