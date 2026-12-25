import { useEffect, useRef } from "react";
export default function Background() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = canvas.current!,
      c = cv.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const dpr = Math.min(2, devicePixelRatio || 1);
    let W = innerWidth,
      H = innerHeight,
      raf = 0,
      timer: ReturnType<typeof setTimeout> | undefined;
    const rs = () => {
      W = innerWidth;
      H = innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    rs();
    addEventListener("resize", rs);
    const N = Array.from({ length: 34 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));
    const f = () => {
      c.clearRect(0, 0, W, H);
      N.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
      });
      for (let i = 0; i < N.length; i++)
        for (let j = i + 1; j < N.length; j++) {
          const dx = N[i].x - N[j].x,
            dy = N[i].y - N[j].y,
            d = Math.sqrt(dx * dx + dy * dy);
          if (d < 140) {
            c.strokeStyle = `rgba(138,92,255,${(1 - d / 140) * 0.55})`;
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(N[i].x, N[i].y);
            c.lineTo(N[j].x, N[j].y);
            c.stroke();
          }
        }
      c.fillStyle = "#29e0ff";
      N.forEach((n) => {
        c.beginPath();
        c.arc(n.x, n.y, 2, 0, 6.3);
        c.fill();
      });
      if (!still && !document.hidden) raf = requestAnimationFrame(f);
      else if (!still) timer = setTimeout(f, 500);
    };
    f();
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      removeEventListener("resize", rs);
    };
  }, []);
  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none fixed inset-0 h-full w-full"
      style={{ zIndex: 0, opacity: 0.55 }}
    />
  );
}
