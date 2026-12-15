import { useState } from "react";
import { CalendarDays, MapPin, QrCode } from "lucide-react";
import { site } from "../data/site";
import Reveal from "./reveal";

export default function Register() {
  const [qrReady, setQrReady] = useState(false);

  return (
    <section id="register" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-[radial-gradient(90%_90%_at_100%_0,rgba(200,149,90,0.18),transparent_60%),radial-gradient(90%_90%_at_0_100%,rgba(236,208,170,0.12),transparent_60%)] px-6 py-12 text-center md:px-12 md:py-16">
          <p className="text-xs tracking-[0.4em] text-gold-deep">REGISTER</p>

          <h2 className="gold-text mt-3 font-display text-4xl leading-tight md:text-6xl">
            Evolve beyond limits
          </h2>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 font-display text-2xl text-cream sm:flex-row sm:gap-10">
            <span className="inline-flex items-center gap-3">
              <CalendarDays className="text-gold" size={22} />
              {site.festDateLabel}
            </span>
            <span className="inline-flex items-center gap-3">
              <MapPin className="text-gold" size={22} />
              {site.venue}
            </span>
          </div>

          <div className="animate-float mx-auto mt-10 grid h-52 w-52 place-items-center rounded-[1.75rem] border border-line bg-white p-4 shadow-[0_20px_60px_rgba(200,149,90,0.25)]">
            {qrReady ? (
              <img
                src="/qr-register.png"
                alt="Scan to register for TechMania 4.0"
                className="h-full w-full object-contain"
              />
            ) : (
              <>
                <img
                  src="/qr-register.png"
                  alt=""
                  className="hidden"
                  onLoad={() => setQrReady(true)}
                />
                <div className="grid h-full w-full place-items-center rounded-2xl border-2 border-dashed border-gold-deep/50 text-center text-night">
                  <div>
                    <QrCode className="mx-auto text-gold-deep" size={54} />
                    <p className="mt-3 px-3 text-xs font-medium tracking-wide">
                      QR code coming soon
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          <p className="mx-auto mt-6 max-w-md text-sm text-muted">
            Scan the QR code to register, or tap the button below if you are
            already on your phone.
          </p>

          <a
            href={site.registrationUrl}
            className="animate-glow mt-8 inline-flex rounded-full bg-gradient-to-r from-gold to-gold-deep px-8 py-4 font-semibold text-night transition hover:brightness-110 active:scale-95"
          >
            Scan or tap to register
          </a>
        </div>
      </Reveal>
    </section>
  );
}