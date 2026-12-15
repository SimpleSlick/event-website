import { ChevronDown } from "lucide-react";
import Countdown from "./components/countdown";
import Events from "./components/events";
import Footer from "./components/footer";
import Legacy from "./components/legacy";
import Navbar from "./components/navbar";
import Register from "./components/register";
import { site } from "./data/site";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main>
        {/* Hero placeholder - Bhavya's animated Hero will replace this section */}
        <section
          id="home"
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 pt-24 pb-16 text-center"
        >
          <div className="pointer-events-none absolute h-[34rem] w-[34rem] rounded-full border border-line/70 animate-[spin_45s_linear_infinite]" />
          <div className="pointer-events-none absolute h-[24rem] w-[24rem] rounded-full border border-dashed border-gold-deep/40 animate-[spin_32s_linear_infinite_reverse]" />
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gold-deep/20 blur-3xl" />

          <p className="animate-fade-up relative text-xs tracking-[0.45em] text-gold-deep">
            {site.editionLabel.toUpperCase()} · {site.festDateLabel.toUpperCase()}
          </p>

          <h1
            className="gold-text animate-fade-up relative mt-5 font-display text-6xl leading-none italic md:text-9xl"
            style={{ animationDelay: "120ms" }}
          >
            TechMania 4.0
          </h1>

          <p
            className="animate-fade-up relative mt-5 font-display text-3xl tracking-[0.35em] text-cream md:text-5xl"
            style={{ animationDelay: "240ms" }}
          >
            {site.theme.toUpperCase()}
          </p>

          <p
            className="animate-fade-up relative mt-6 max-w-xl text-muted"
            style={{ animationDelay: "360ms" }}
          >
            {site.tagline} Twenty-five years of the IT Department, one
            transformation.
          </p>

          <div
            className="animate-fade-up relative mt-10 flex flex-wrap justify-center gap-4"
            style={{ animationDelay: "480ms" }}
          >
            <a
              href="#events"
              className="animate-glow rounded-full bg-gradient-to-r from-gold to-gold-deep px-7 py-3.5 font-semibold text-night transition hover:brightness-110 active:scale-95"
            >
              Explore Events
            </a>
            <a
              href="#register"
              className="rounded-full border border-line bg-coal/70 px-7 py-3.5 font-semibold text-gold transition hover:border-gold-deep active:scale-95"
            >
              Register
            </a>
          </div>

          <a
            href="#countdown"
            aria-label="Scroll to countdown"
            className="animate-bounce relative mt-16 text-gold"
          >
            <ChevronDown size={28} />
          </a>
        </section>

        <Countdown />
        <Legacy />
        <Events />
        <Register />
      </main>

      <Footer />
    </div>
  );
}