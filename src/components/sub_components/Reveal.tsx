import { motion } from "framer-motion";
import type { ReactNode } from "react";
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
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
        style={{ fontSize: "clamp(28px,7.5vw,44px)" }}
        className="font-bold leading-[1.05]"
      >
        <small className="mono mb-2.5 block text-xs font-semibold tracking-[.14em] text-[#39ff88]">
          {small}
        </small>
        {children}
      </h2>
    </Reveal>
  );
}
