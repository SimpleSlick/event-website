import { useEffect, useRef } from "react";

export default function CodeRain() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current!,
      c = cv.getContext("2d")!,
      ch = "01{}[]();<>/=+#bug".split("");
    let cols = 0,
      y: number[] = [],
      W = 0,
      H = 0;
    const rs = () => {
      W = cv.width = innerWidth;
      H = cv.height = innerHeight;
      cols = Math.ceil(W / 18);
      y = Array.from({ length: cols }, () => (Math.random() * H) / 16);
    };
    rs();
    addEventListener("resize", rs);
    const t = setInterval(() => {
      if (document.hidden) return;
      c.fillStyle = "rgba(6,10,16,.07)";
      c.fillRect(0, 0, W, H);
      c.shadowBlur = 8;
      c.shadowColor = c.fillStyle;
      c.font = "600 16px monospace";
      for (let i = 0; i < cols; i++) {
        c.fillStyle =
          Math.random() < 0.04
            ? "#ff4d5e"
            : Math.random() < 0.5
              ? "#39ff88"
              : "#3fd9ff";
        c.fillText(ch[(Math.random() * ch.length) | 0], i * 18, y[i] * 16);
        if (y[i] * 16 > H && Math.random() > 0.975) y[i] = 0;
        y[i]++;
      }
    }, 90);
    return () => {
      clearInterval(t);
      removeEventListener("resize", rs);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-80"
    />
  );
}
