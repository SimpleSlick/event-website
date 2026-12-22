import { Globe } from "lucide-react";
export default function Header() {
  return (
    <header
      className="mono fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-2.5 text-sm font-semibold backdrop-blur md:px-12"
      style={{ background: "linear-gradient(#0a0916ee,#0a091600)" }}
    >
      <a href="#top">
        &lt;<b className="text-[#ff4fa3]">TECHMANIA</b> 4.0/&gt;
      </a>
      <div
        className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[#2de2ff]"
        style={{ borderColor: "rgba(139,107,255,.3)", background: "#0008" }}
      >
        <Globe size={14} /> clone mode
      </div>
    </header>
  );
}
