export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-2.5 backdrop-blur md:px-12"
      style={{ background: "linear-gradient(#0b0712f2,#0b071200)" }}
    >
      <a href="#top" className="di font-bold" style={{ fontSize: 14 }}>
        TECH<b className="gt">MANIA</b> 4.0
      </a>
      <div
        className="flex items-center gap-2 rounded-full border px-3 py-1 font-bold tracking-[.14em] text-[#ff2d8a]"
        style={{
          borderColor: "rgba(255,45,138,.3)",
          background: "#0008",
          fontSize: 12,
        }}
      >
        <i className="rm-blink h-2 w-2 rounded-full bg-[#ff2d8a]" />
        REC
      </div>
    </header>
  );
}