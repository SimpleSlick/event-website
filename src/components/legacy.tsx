import { Moon, Sparkles, Sprout, Sunrise } from "lucide-react";
import Reveal from "./reveal";

const stages = [
  {
    title: "Spark",
    description: "An idea starts small, like an egg on a leaf.",
    icon: Sparkles,
  },
  {
    title: "Grow",
    description: "Students learn, build and break things.",
    icon: Sprout,
  },
  {
    title: "Cocoon",
    description: "Skills deepen in labs, late nights and teamwork.",
    icon: Moon,
  },
  {
    title: "Emerge",
    description: "TechMania 4.0 lets everything take flight.",
    icon: Sunrise,
  },
];

export default function Legacy() {
  return (
    <section id="legacy" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="gold-text animate-float font-display text-[9rem] leading-none italic md:text-[16rem]">
          25
        </div>
        <p className="mt-2 text-xs tracking-[0.4em] text-gold-deep">LEGACY</p>
        <h2 className="mt-3 font-display text-4xl text-gold md:text-6xl">
          25 years of innovation
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          A legacy of ideas, a culture of innovation, and a community that
          keeps evolving.
        </p>
      </Reveal>

      <div className="relative mt-14 border-l border-line pl-8 md:pl-12">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <Reveal key={stage.title} delay={index * 140}>
              <article className="group relative pb-12 last:pb-0">
                <span className="absolute top-1 -left-[2.55rem] grid h-9 w-9 place-items-center rounded-full border border-line bg-coal text-gold shadow-[0_0_24px_rgba(200,149,90,0.35)] transition group-hover:scale-110 md:-left-[3.55rem]">
                  <Icon size={17} />
                </span>

                <h3 className="font-display text-3xl text-gold transition group-hover:translate-x-1">
                  {stage.title}
                </h3>
                <p className="mt-2 max-w-lg text-muted">{stage.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}