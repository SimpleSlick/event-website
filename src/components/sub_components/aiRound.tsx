import { ROUNDS, TOOLS } from "../../data/aiData";
import Reveal, { SectionTitle, sec, secStyle, ln } from "./aiReveal";
export default function Rounds() {
  return (
    <section id="rounds" className={sec} style={secStyle}>
      <SectionTitle small="// 3 ROUNDS">
        From idea to <span className="ai-gt">working prototype</span>
      </SectionTitle>
      <Reveal>
        <p className="text-[#9d93c4]" style={{ maxWidth: "60ch" }}>
          A practical AI competition. Teams use AI tools to turn an idea into a
          functional prototype that solves a real-world problem, judged on
          creativity, effective AI use, implementation and presentation.
        </p>
      </Reveal>
      <div className="grid gap-3.5 md:grid-cols-3" style={{ marginTop: 26 }}>
        {ROUNDS.map((r, i) => (
          <Reveal key={r.no} delay={i * 0.08}>
            <div
              className="ai-rc relative h-full overflow-hidden border p-5"
              style={{
                ...ln,
                borderRadius: 22,
                background: "linear-gradient(160deg,#1a1440,#0f0b26)",
                ["--sc" as any]: r.scan,
                ["--sd" as any]: r.delay,
              }}
            >
              <div
                className="font-bold tracking-[.18em] text-[#ff4fd8]"
                style={{ fontSize: 12 }}
              >
                {r.no}
              </div>
              <div
                className="absolute border border-[#29e0ff] px-3 py-0.5 font-bold text-[#29e0ff]"
                style={{ right: 16, top: 16, borderRadius: 20, fontSize: 12 }}
              >
                {r.time}
              </div>
              <h3 className="di mb-1 mt-1.5" style={{ fontSize: 22 }}>
                {r.title}
              </h3>
              <p className="m-0 text-[#9d93c4]">{r.text}</p>
              <ul
                className="mb-0 mt-2.5 list-disc pl-5 text-[#9d93c4]"
                style={{ fontSize: 15 }}
              >
                {r.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-5 flex flex-wrap gap-2">
          {TOOLS.map((t, i) => {
            const c = ["#8a5cff", "#29e0ff", "#ff4fd8"][i % 3];
            const col = i % 3 === 0 ? "#cdbfff" : c;
            return (
              <span
                key={t}
                className="ai-fb rounded-full border px-3.5 py-1 font-bold"
                style={{
                  borderColor: c,
                  color: col,
                  fontSize: 13,
                  animationDelay: `${-(i % 3) * 1.5}s`,
                }}
              >
                {t}
              </span>
            );
          })}
        </div>
      </Reveal>
      <Reveal>
        <div
          className="mt-3.5 border-l-[3px] border-[#b6ff5a] px-3.5 py-2.5 text-[#d8f5b0]"
          style={{
            background: "rgba(182,255,90,.06)",
            fontSize: 15,
            borderRadius: "0 10px 10px 0",
          }}
        >
          A beginner-friendly no-code or low-code route may be permitted
          alongside conventional coding, so everyone can take part.
        </div>
      </Reveal>
    </section>
  );
}
