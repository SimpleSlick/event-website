export default function Header({ squashed }: { squashed: number }) {
  return (
    <header
      className="mono fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[18px] py-2.5 text-[13px] font-semibold backdrop-blur-[6px] md:px-12"
      style={{ background: "linear-gradient(#060a10f2,#060a1000)" }}
    >
      <a href="#top">
        &lt;<b className="text-[#39ff88]">TECHMANIA</b> 4.0/&gt;
      </a>
      <div
        className="rounded-full border px-3 py-1.5 text-[#3fd9ff]"
        style={{ borderColor: "rgba(63,217,255,.2)", background: "#0008" }}
      >
        🐛 squashed: <span className="text-[#39ff88]">{squashed}</span>
      </div>
    </header>
  );
}
