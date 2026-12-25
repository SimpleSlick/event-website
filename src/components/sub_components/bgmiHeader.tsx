export default function Header() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-2.5 backdrop-blur md:px-12"
      style={{ background: "linear-gradient(#0a0c09f0,#0a0c0900)" }}
    >
      <a href="#top" className="st tracking-[.06em]" style={{ fontSize: 18 }}>
        TECH<b className="text-[#ffb21a]">MANIA</b> 4.0
      </a>
      <div
        className="flex items-center gap-2 border px-3 py-1 font-bold tracking-[.14em] text-[#ffb21a]"
        style={{
          borderColor: "rgba(255,178,26,.28)",
          background: "#000a",
          fontSize: 13,
        }}
      >
        <i
          className="h-2 w-2 rounded-full bg-[#ff3b3b]"
          style={{ animation: "bgBlink 1s infinite" }}
        />
        <span id="bgmi-hits">TAP TO SHOOT</span>
      </div>
    </header>
  );
}