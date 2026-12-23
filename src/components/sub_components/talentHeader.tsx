export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-2.5 backdrop-blur md:px-12"
      style={{ background: "linear-gradient(#0d0615f0,#0d061500)" }}
    >
      <a href="#top" className="di" style={{ fontSize: 17 }}>
        TECH<b className="text-[#ff3d9a]">MANIA</b> 4.0
      </a>
      <div
        className="flex items-center gap-2 rounded-full border px-3 py-1 font-bold tracking-[.14em] text-[#ff3d9a]"
        style={{
          borderColor: "rgba(255,61,154,.35)",
          background: "#0008",
          fontSize: 12,
        }}
      >
        <i className="th-blink h-2 w-2 rounded-full bg-[#ff3d9a]" />
        ON STAGE
      </div>
    </header>
  );
}
