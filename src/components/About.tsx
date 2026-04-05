"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center">
          {/* Text — 60% */}
          <div className="lg:col-span-3">
            <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium">
              Hakkımızda
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] leading-tight">
              Beşiktaş&apos;ın Kalbinde,<br />
              Sağlıklı Yaşamın Adresi
            </h2>
            <div className="mt-8 space-y-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              <p>
                İstanbul&apos;un en dinamik semtlerinden Beşiktaş&apos;ta, Nüzhetiye Caddesi üzerinde kapılarını açan His Pilates,
                beden ve zihin sağlığını bir arada ele alan bütüncül bir yaklaşım sunuyor. Stüdyomuz, modern yaşamın
                yoğunluğundan bir nefes almak isteyenler için tasarlandı.
              </p>
              <p>
                Deneyimli ve sertifikalı eğitmenlerimiz, her seviyeye uygun kişiselleştirilmiş programlarla
                sizlere eşlik ediyor. İster pilates dünyasına ilk adımınızı atın, ister uzun yıllardır pratik yapıyor olun —
                burada kendinizi evinizde hissedeceksiniz.
              </p>
              <p>
                His Pilates olarak, sadece egzersiz yapmak değil, yaşam kalitenizi yükseltmek için buradayız.
                Küçük grup dersleri, özel seanslar ve sıcak stüdyo atmosferimizle fark yaratıyoruz.
              </p>
            </div>
          </div>

          {/* Decorative element — 40% */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative w-72 h-80">
              {/* Background shapes */}
              <div className="absolute top-0 right-0 w-56 h-56 bg-[var(--color-surface)] rounded-3xl" />
              <div className="absolute bottom-0 left-0 w-48 h-48 border-2 border-[var(--color-accent)]/20 rounded-3xl" />

              {/* Studio info card */}
              <div className="absolute top-12 left-6 bg-white rounded-2xl shadow-xl p-8 z-10">
                <div className="font-[family-name:var(--font-playfair)] text-[2rem] font-bold text-[var(--color-text)] leading-tight">
                  10+ Yıl
                </div>
                <p className="mt-2 text-sm text-[var(--color-text-muted)]">Deneyim &amp; Uzmanlık</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-accent)]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-sm text-[var(--color-text-muted)]">Beşiktaş, İstanbul</span>
                </div>
              </div>

              {/* Accent dot */}
              <div className="absolute -bottom-4 right-12 w-8 h-8 bg-[var(--color-accent)] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
