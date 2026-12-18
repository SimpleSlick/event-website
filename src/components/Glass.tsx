import type { ReactNode } from "react";

type GlassProps = {
  children: ReactNode;
  className?: string;
};

export const glassStyle = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(20,16,8,0.32) 55%, rgba(10,8,4,0.38) 100%)",
  backdropFilter: "blur(28px) saturate(140%)",
  WebkitBackdropFilter: "blur(28px) saturate(140%)",
  border: "1px solid rgba(255,255,255,0.18)",
  boxShadow:
    "inset 0 1px 0 rgba(255,255,255,0.18), 0 1px 24px -1px rgba(0,0,0,0.10)",
} as const;

export default function Glass({ children, className = "" }: GlassProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1.5rem] ${className}`}
      style={{
        // dark grey glass, not white - background colour bleeds through muted
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(20,16,8,0.32) 55%, rgba(10,8,4,0.38) 100%)",
        backdropFilter: "blur(28px) saturate(140%)",
        WebkitBackdropFilter: "blur(28px) saturate(140%)",
        border: "1px solid rgba(255,255,255,0.18)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.18), 0 1px 24px -1px rgba(0,0,0,0.10)",
      }}
    >
      <div className="relative">{children}</div>
    </div>
  );
}