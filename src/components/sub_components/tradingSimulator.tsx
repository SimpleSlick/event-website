import { useEffect, useRef, useState } from "react";
import { NEWS, fm } from "../../data/TradingData";
import Reveal, { SectionTitle, sec, secStyle } from "./tradingReveal";
const N = 70;
type Snap = {
  price: number;
  chg: number;
  cash: number;
  qty: number;
  avg: number;
  pv: number;
  pl: number;
};
export default function Simulator() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const s = useRef({
    P: [] as number[],
    price: 250,
    cash: 100000,
    qty: 0,
    avg: 0,
    bias: 0,
    bt: 0,
    tick0: 250,
  });
  const [q, setQ] = useState(1);
  const qRef = useRef(1);
  const [msg, setMsg] = useState("Start with ₹1,00,000 of virtual cash.");
  const [news, setNews] = useState("📰 Waiting for market news…");
  const [snap, setSnap] = useState<Snap>({
    price: 250,
    chg: 0,
    cash: 100000,
    qty: 0,
    avg: 0,
    pv: 100000,
    pl: 0,
  });
  const ui = () => {
    const st = s.current,
      last = st.P[st.P.length - 1] ?? 250,
      pv = st.cash + st.qty * last;
    setSnap({
      price: last,
      chg: (last / st.tick0 - 1) * 100,
      cash: st.cash,
      qty: st.qty,
      avg: st.avg,
      pv,
      pl: pv - 100000,
    });
  };
  const init = () => {
    const st = s.current;
    st.cash = 100000;
    st.qty = 0;
    st.avg = 0;
    st.price = 250;
    st.P = [];
    for (let i = 0; i < N; i++) {
      st.price *= 1 + (Math.random() - 0.5) * 0.012;
      st.P.push(st.price);
    }
    st.tick0 = st.P[0];
    setMsg("Start with ₹1,00,000 of virtual cash.");
    ui();
  };
  useEffect(() => {
    init();
    const cv = canvas.current!,
      cx = cv.getContext("2d")!;
    const dpr = Math.min(2, devicePixelRatio || 1);
    let W = 0,
      H = 0,
      raf = 0;
    const resize = () => {
      W = cv.clientWidth;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      if (W) {
        const st = s.current,
          P = st.P;
        cx.clearRect(0, 0, W, H);
        let mn = Math.min(...P),
          mx = Math.max(...P);
        const pd = (mx - mn) * 0.15 || 1;
        mn -= pd;
        mx += pd;
        const up = P[P.length - 1] >= P[0],
          col = up ? "#22e58a" : "#ff4d5e";
        const X = (i: number) => (i / (N - 1)) * W,
          Y = (v: number) => H - 12 - ((v - mn) / (mx - mn)) * (H - 24);
        cx.strokeStyle = "rgba(255,255,255,.06)";
        cx.lineWidth = 1;
        for (let g = 1; g < 5; g++) {
          cx.beginPath();
          cx.moveTo(0, (H * g) / 5);
          cx.lineTo(W, (H * g) / 5);
          cx.stroke();
        }
        const gr = cx.createLinearGradient(0, 0, 0, H);
        gr.addColorStop(0, up ? "rgba(34,229,138,.35)" : "rgba(255,77,94,.35)");
        gr.addColorStop(1, "rgba(0,0,0,0)");
        cx.beginPath();
        P.forEach((v, i) =>
          i ? cx.lineTo(X(i), Y(v)) : cx.moveTo(X(i), Y(v)),
        );
        cx.strokeStyle = col;
        cx.lineWidth = 2.4;
        cx.stroke();
        cx.lineTo(W, H);
        cx.lineTo(0, H);
        cx.closePath();
        cx.fillStyle = gr;
        cx.fill();
        cx.beginPath();
        cx.arc(
          X(N - 1) - 4,
          Y(P[N - 1]),
          4 + Math.sin(Date.now() / 250) * 1.5,
          0,
          6.3,
        );
        cx.fillStyle = col;
        cx.fill();
        if (st.qty > 0) {
          cx.setLineDash([5, 5]);
          cx.strokeStyle = "#ffc94a";
          cx.beginPath();
          cx.moveTo(0, Y(st.avg));
          cx.lineTo(W, Y(st.avg));
          cx.stroke();
          cx.setLineDash([]);
        }
      }
      raf = requestAnimationFrame(draw);
    };
    resize();
    draw();
    addEventListener("resize", resize);
    const step = setInterval(() => {
      if (document.hidden) return;
      const st = s.current;
      st.price = Math.max(
        20,
        st.price * (1 + (Math.random() - 0.5) * 0.012 + st.bias),
      );
      st.P.push(st.price);
      if (st.P.length > N) st.P.shift();
      if (st.bt > 0) st.bt--;
      else st.bias = 0;
      ui();
    }, 800);
    const fireNews = () => {
      const n = NEWS[(Math.random() * NEWS.length) | 0];
      s.current.bias = n[1];
      s.current.bt = 8;
      setNews(n[0] + (n[1] > 0 ? " ▲" : " ▼"));
    };
    const newsTimer = setInterval(fireNews, 11000);
    const newsFirst = setTimeout(fireNews, 3000);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(step);
      clearInterval(newsTimer);
      clearTimeout(newsFirst);
      removeEventListener("resize", resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const buy = () => {
    const st = s.current,
      p = st.P[N - 1],
      c = p * qRef.current;
    if (st.cash < c) {
      setMsg("Not enough cash for that order.");
      return;
    }
    st.avg = (st.avg * st.qty + c) / (st.qty + qRef.current);
    st.qty += qRef.current;
    st.cash -= c;
    setMsg(`Bought ${qRef.current} @ ${fm(+p.toFixed(2))}`);
    ui();
  };
  const sell = () => {
    const st = s.current,
      p = st.P[N - 1];
    if (st.qty < qRef.current) {
      setMsg("You do not hold that many shares.");
      return;
    }
    st.qty -= qRef.current;
    st.cash += p * qRef.current;
    if (!st.qty) st.avg = 0;
    setMsg(`Sold ${qRef.current} @ ${fm(+p.toFixed(2))}`);
    ui();
  };
  const up = snap.chg >= 0;
  return (
    <section id="sim" className={sec} style={secStyle}>
      <SectionTitle small="// LIVE DEMO">Make your first trade</SectionTitle>
      <Reveal>
        <div
          className="overflow-hidden border bg-[#0e151b]"
          style={{
            marginTop: 24,
            borderColor: "rgba(34,229,138,.25)",
            borderRadius: 14,
          }}
        >
          <div className="flex items-end justify-between gap-2.5 px-4 pt-3.5">
            <div>
              <b
                className="mono block font-semibold tracking-[.14em] text-[#7f95a3]"
                style={{ fontSize: 12 }}
              >
                NEXA LABS · DEMO
              </b>
              <div
                className="mono font-semibold leading-none"
                style={{ fontSize: "clamp(28px,8vw,40px)" }}
              >
                {fm(+snap.price.toFixed(2))}
              </div>
            </div>
            <div
              className="mono font-semibold"
              style={{ fontSize: 14, color: up ? "#22e58a" : "#ff4d5e" }}
            >
              {up ? "▲ +" : "▼ "}
              {snap.chg.toFixed(2)}%
            </div>
          </div>
          <canvas
            ref={canvas}
            aria-label="Live price chart"
            className="block w-full"
            style={{ height: 210 }}
          />
          <div
            className="mono mx-4 flex items-center border-l-[3px] border-[#ffc94a] px-3 py-2 font-medium text-[#ffc94a]"
            style={{
              background: "rgba(255,201,74,.08)",
              fontSize: 13,
              minHeight: 38,
            }}
          >
            {news}
          </div>
          <div className="grid grid-cols-3 gap-2 px-4 pt-3.5 md:grid-cols-6">
            {[
              ["CASH", fm(Math.round(snap.cash))],
              [
                "HOLDING",
                snap.qty + (snap.qty ? ` @ ${fm(+snap.avg.toFixed(1))}` : ""),
              ],
              ["PORTFOLIO", fm(Math.round(snap.pv))],
            ].map(([l, v]) => (
              <div
                key={l}
                className="rounded-lg border border-white/[.08] bg-white/[.02] px-2.5 py-2"
              >
                <small
                  className="mono block font-medium tracking-[.12em] text-[#7f95a3]"
                  style={{ fontSize: 10 }}
                >
                  {l}
                </small>
                <b className="mono font-semibold" style={{ fontSize: 14 }}>
                  {v}
                </b>
              </div>
            ))}
          </div>
          <div
            className="mono flex items-center gap-2 px-4 pt-3.5 font-medium text-[#7f95a3]"
            style={{ fontSize: 12 }}
          >
            QTY
            {[1, 5, 10].map((n) => (
              <button
                key={n}
                onClick={() => {
                  setQ(n);
                  qRef.current = n;
                }}
                className="rounded-md border bg-transparent px-3 py-1 font-semibold transition active:scale-95"
                style={{
                  fontSize: 13,
                  borderColor: q === n ? "#ffc94a" : "#ffffff25",
                  color: q === n ? "#ffc94a" : "#e6f0f5",
                }}
              >
                {n}
              </button>
            ))}
            <span className="ml-auto">
              P&amp;L{" "}
              <b style={{ color: snap.pl >= 0 ? "#22e58a" : "#ff4d5e" }}>
                {snap.pl >= 0 ? "+" : ""}
                {fm(Math.round(snap.pl))}
              </b>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 px-4 pb-2 pt-3.5">
            <button
              onClick={buy}
              className="rounded-lg border-0 p-4 font-bold tracking-[.1em] transition active:scale-[.97]"
              style={{
                fontSize: 17,
                background: "#22e58a",
                color: "#02150c",
                touchAction: "manipulation",
              }}
            >
              BUY
            </button>
            <button
              onClick={sell}
              className="rounded-lg border-0 p-4 font-bold tracking-[.1em] text-white transition active:scale-[.97]"
              style={{
                fontSize: 17,
                background: "#ff4d5e",
                touchAction: "manipulation",
              }}
            >
              SELL
            </button>
          </div>
          <div
            className="mono flex justify-between gap-2.5 px-4 pb-3.5 font-medium text-[#7f95a3]"
            style={{ fontSize: 12, minHeight: 30 }}
          >
            <span>{msg}</span>
            <button
              onClick={init}
              className="border-0 bg-transparent font-medium text-[#4aa8ff] underline"
              style={{ fontSize: 12 }}
            >
              reset
            </button>
          </div>
        </div>
      </Reveal>
      <Reveal>
        <p className="text-[#7f95a3]" style={{ fontSize: 14, marginTop: 10 }}>
          This is a practice demo with fake prices. No real money is used in the
          event.
        </p>
      </Reveal>
    </section>
  );
}
