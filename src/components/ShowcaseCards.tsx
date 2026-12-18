import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Glass, { glassStyle } from "./Glass";

const cards = [
  { id: 1, tag: "01 — The Beginning", title: "Where It Started", text: "Replace this with your text. Two or three lines about this chapter, what happened, why it matters. Keep it short, card should breathe." },
  { id: 2, tag: "02 — The Growth", title: "Rising Higher", text: "Replace this with your text. Two or three lines about this chapter, what happened, why it matters. Keep it short, card should breathe." },
  { id: 3, tag: "03 — The Legacy", title: "25 Years Strong", text: "Replace this with your text. Two or three lines about this chapter, what happened, why it matters. Keep it short, card should breathe." },
  { id: 4, tag: "04 — The Future", title: "Metamorphosis", text: "Replace this with your text. Two or three lines about this chapter, what happened, why it matters. Keep it short, card should breathe." },
];

const cursive = { fontFamily: "'Pinyon Script', cursive" } as const;

export default function ShowcaseCards() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = cards.length;

  const next = () => setActive((a) => (a + 1) % n);
  const prev = () => setActive((a) => (a - 1 + n) % n);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [paused, active]);

  return (
    <section style={{ maxWidth: 1267 }} className="relative mx-auto w-full px-4 py-24 md:px-6">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative ml-16 md:ml-28"
        style={{ height: 400 }}
      >
        {cards.map((card, i) => {
          const offset = (i - active + n) % n;
          const flip = i % 2 === 1;
          return (
            <motion.article
              key={card.id}
              animate={{
                x: offset * -56,
                scale: 1 - offset * 0.04,
                opacity: offset === 0 ? 1 : offset === 1 ? 0.85 : offset === 2 ? 0.6 : 0,
                filter: `brightness(${1 - offset * 0.28})`,
              }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{
                ...glassStyle,
                borderRadius: 32,
                zIndex: 30 - offset * 10,
                pointerEvents: offset === 0 ? "auto" : "none",
                willChange: "transform, opacity",
                boxShadow:
                  "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 0 80px rgba(217,164,65,0.14), inset 0 0 24px rgba(255,217,122,0.10)",
              }}
              className="absolute inset-0 overflow-hidden p-6 md:p-10"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(420px 260px at 85% 0%, rgba(255,217,122,0.20), transparent 65%), radial-gradient(420px 260px at 10% 100%, rgba(217,164,65,0.14), transparent 65%)",
                }}
              />

              <div className="relative grid h-full items-center gap-8 md:grid-cols-5 md:gap-12">
                {/* Circle */}
                <div className={`flex justify-center md:col-span-2 ${flip ? "md:order-2" : ""}`}>
                  <div
                    style={{
                      ...glassStyle,
                      boxShadow:
                        "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 0 50px rgba(255,217,122,0.16)",
                    }}
                    className="grid aspect-square w-48 place-items-center rounded-full md:w-72"
                  >
                    <span style={{ ...cursive, fontSize: 72, lineHeight: 1 }} className="text-[#E8C97A]">
                      {card.id}
                    </span>
                  </div>
                </div>

                {/* Tag + rectangular text box, tag aligned to box edge */}
                <div className={`md:col-span-3 ${flip ? "md:order-1" : ""}`}>
                  <p
                    style={{ fontSize: 11, letterSpacing: "0.35em" }}
                    className="mb-3 pl-2 text-[#E8C97A]"
                  >
                    {card.tag.toUpperCase()}
                  </p>
                  <Glass className="p-7 md:p-9">
                    <h3 style={{ ...cursive, fontSize: 44, lineHeight: 1.15 }} className="text-[#FFF3D6]">
                      {card.title}
                    </h3>
                    <p className="mt-4 leading-relaxed text-white/70">{card.text}</p>
                  </Glass>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-5">
        <button onClick={prev} aria-label="Previous card" style={glassStyle} className="grid h-11 w-11 place-items-center rounded-full text-[#E8C97A] transition hover:bg-white/10 active:scale-95">
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-2">
          {cards.map((card, i) => (
            <button
              key={card.id}
              onClick={() => setActive(i)}
              aria-label={`Go to card ${card.id}`}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? "w-8 bg-[#E8C97A]" : "w-2 bg-white/30 hover:bg-white/60"}`}
            />
          ))}
        </div>

        <button onClick={next} aria-label="Next card" style={glassStyle} className="grid h-11 w-11 place-items-center rounded-full text-[#E8C97A] transition hover:bg-white/10 active:scale-95">
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}