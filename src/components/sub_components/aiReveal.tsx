import { motion } from "framer-motion";
import type { ReactNode } from "react";
export default function Reveal({
  children,
  delay = 0,
}: {
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay }}
    >
      {children}
    </motion.div>
  );
}
export function SectionTitle({
  small,
  children,
}: {
  small: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <h2
        className="di leading-[1.05]"
        style={{ fontSize: "clamp(26px,7vw,40px)" }}
      >
        <small
          className="mb-2.5 block font-bold tracking-[.26em] text-[#29e0ff]"
          style={{ fontSize: 12, fontFamily: "'DM Sans',sans-serif" }}
        >
          {small}
        </small>
        {children}
      </h2>
    </Reveal>
  );
}
export const sec = "relative z-[2] mx-auto px-5 py-16 md:px-12 md:py-24";
export const secStyle = { maxWidth: 1080 } as const;
export const ln = { borderColor: "rgba(138,92,255,.38)" };
export const btnP =
  "di ai-ping inline-block cursor-pointer rounded-full px-7 py-3.5 font-bold tracking-[.08em] text-white";
export const btnPStyle = {
  fontSize: 14,
  background: "linear-gradient(110deg,#8a5cff,#ff4fd8)",
} as const;
export const btnG =
  "inline-block cursor-pointer rounded-full border-2 border-[#29e0ff] px-7 py-3.5 font-bold tracking-[.08em] text-[#29e0ff]";
