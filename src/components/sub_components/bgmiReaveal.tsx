import { motion } from "framer-motion";
import type { ReactNode } from "react";
export default function Reveal({
  children,
  delay = 0,
  y = 22,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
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
  center,
}: {
  small?: string;
  children: ReactNode;
  center?: boolean;
}) {
  return (
    <Reveal>
      <h2
        className="st uppercase italic leading-none"
        style={{
          fontSize: "clamp(28px,8vw,46px)",
          letterSpacing: ".02em",
          textAlign: center ? "center" : "left",
        }}
      >
        {small && (
          <small
            className="mb-2.5 block font-bold not-italic text-[#ffb21a]"
            style={{
              fontSize: 13,
              letterSpacing: ".28em",
              fontFamily: "Rajdhani,sans-serif",
            }}
          >
            {small}
          </small>
        )}
        {children}
        <span
          className="block bg-[#ffb21a]"
          style={{
            width: 96,
            height: 6,
            marginTop: 12,
            marginLeft: center ? "auto" : 0,
            marginRight: center ? "auto" : 0,
            clipPath: "polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)",
          }}
        />
      </h2>
    </Reveal>
  );
}
export const sec = "relative mx-auto px-5 md:px-12";
export const secStyle = {
  zIndex: 2,
  maxWidth: 1080,
  paddingTop: 64,
  paddingBottom: 64,
} as const;
