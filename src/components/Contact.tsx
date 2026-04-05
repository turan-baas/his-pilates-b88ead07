"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const ref = useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — Contact info + form */}
          <div>
            <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium">
              İletişim
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] leading-tight">
              Bize Ulaşın
            </h2>

            {/* Contact details */}
            <div className="mt-8 space-y-5">
              <a
                href="tel:+905348496677"
                className="flex items-center gap-4 text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-surface)] flex items-center justify-center group-hover:bg-[var(--color-accent)]/10 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Telefon</p>
                  <p className="font-medium">+90 534 849 66 77</p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-[var(--color-text)]">
                <div className="w-12 h-12 rounded-full bg-[var(--color-surface)] flex items-center justify-center">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">Adres</p>
                  <p className="font-medium">Türkali, Nüzhetiye Cd. No:34, 34000 Beşiktaş/İstanbul</p>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Türkali,+Nüzhetiye+Cd.+No:34,+34000+Beşiktaş/İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] font-medium text-sm transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Form */}
            <form className="mt-10 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent outline-none transition-all duration-200"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-posta Adresiniz"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent outline-none transition-all duration-200"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder-[var(--color-text-muted)] focus:ring-2 focus:ring-[var(--color-accent)] focus:border-transparent outline-none transition-all duration-200 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-8 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.02] hover:shadow-lg transition-all duration-200"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="flex items-stretch">
            <div className="w-full bg-[var(--color-primary)] rounded-2xl border-2 border-[var(--color-accent)]/20 relative overflow-hidden min-h-[400px] flex flex-col">
              {/* Map illustration */}
              <div className="flex-1 flex items-center justify-center relative">
                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "30px 30px",
                  }}
                />

                {/* Map pin */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center shadow-lg shadow-[var(--color-accent)]/30">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div className="w-4 h-4 bg-[var(--color-accent)]/50 rounded-full mt-2 blur-sm" />
                </div>

                {/* Decorative roads */}
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/10" />
                <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/10" />
                <div className="absolute top-[30%] left-[20%] right-[40%] h-[1px] bg-white/5 rotate-[25deg]" />
              </div>

              {/* Bottom overlay */}
              <div className="relative z-10 bg-gradient-to-t from-black/60 to-transparent p-6">
                <p className="font-[family-name:var(--font-playfair)] text-white font-semibold text-lg">
                  His Pilates
                </p>
                <p className="text-white/60 text-sm mt-1">
                  Türkali, Nüzhetiye Cd. No:34, Beşiktaş
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
