import { useEffect } from "react";
import "sakura-js/dist/sakura.min.js";
import "sakura-js/dist/sakura.min.css";

export default function GoldRainfall() {
  useEffect(() => {
    const Sakura = (window as any).Sakura;
    if (!Sakura) {
      console.warn("Sakura.js failed to load. Check your import path.");
      return;
    }

    const sakura = new Sakura("#gold-rainfall", {
      colors: [
        {
          gradientColorStart: "rgba(255, 217, 122, 0.9)",
          gradientColorEnd: "rgba(217, 164, 65, 0.85)",
          gradientColorDegree: 120,
        },
        {
          gradientColorStart: "rgba(255, 243, 214, 0.85)",
          gradientColorEnd: "rgba(255, 233, 184, 0.8)",
          gradientColorDegree: 120,
        },
      ],
      delay: 450,
      fallSpeed: 1.4,
      minSize: 10,   // was 8  (+12.5% min bound)
      maxSize: 16,  // was 13 (+7.7% max bound)
    });

    return () => {
      if (sakura && typeof sakura.stop === "function") {
        sakura.stop(true);
      }
    };
  }, []);

  return (
    <div
      id="gold-rainfall"
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    />
  );
}