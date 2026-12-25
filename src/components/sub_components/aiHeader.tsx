export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-2.5 backdrop-blur md:px-12"
      style={{ background: "linear-gradient(#07060ff2,#07060f00)" }}
    >
      <a href="#top" className="di" style={{ fontSize: 15 }}>
        TECH<b className="text-[#ff4fd8]">MANIA</b> 4.0
      </a>
      <div
        className="rounded-full border px-3 py-1 font-bold tracking-[.1em] text-[#29e0ff]"
        style={{
          borderColor: "rgba(138,92,255,.38)",
          background: "#0008",
          fontSize: 12,
        }}
      >
        TEAMS OF 2–3
      </div>
    </header>
  );
}
