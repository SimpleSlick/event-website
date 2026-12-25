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
        className="font-bold leading-[1.05]"
        style={{ fontSize: "clamp(28px,7.5vw,44px)" }}
      >
        <small className="mono mb-2.5 block text-xs font-semibold tracking-[.14em] text-[#2de2ff]">
          {small}
        </small>
        {children}
      </h2>
    </Reveal>
  );
}
export const sec = "relative mx-auto px-5 md:px-12";
export const secStyle = {
  zIndex: 2,
  maxWidth: 1080,
  paddingTop: 68,
  paddingBottom: 68,
} as const;
