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
        className="font-bold leading-[1.05]"
        style={{ fontSize: "clamp(26px,7.5vw,42px)" }}
      >
        <small
          className="mono mb-2.5 block font-medium tracking-[.2em] text-[#22e58a]"
          style={{ fontSize: 12 }}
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
