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
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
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
        className="di leading-[1.02] text-[#ffd25a]"
        style={{
          fontSize: "clamp(28px,8vw,46px)",
          textShadow: "0 0 24px rgba(255,210,90,.45)",
        }}
      >
        <small
          className="mb-2.5 block font-bold tracking-[.28em] text-[#ff3d9a]"
          style={{
            fontSize: 12,
            fontFamily: "Rubik,sans-serif",
            textShadow: "none",
          }}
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
