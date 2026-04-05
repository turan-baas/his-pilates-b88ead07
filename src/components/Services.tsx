"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    title: "Mat Pilates",
    description:
      "Özel tasarlanmış mat pilates dersleri ile vücudunuzun esnekliğini ve gücünü artırın. Küçük gruplar halinde, temel kas gruplarını güçlendiren etkili egzersiz programları.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth={1.5}>
        <rect x="4" y="12" width="24" height="8" rx="2" />
        <path d="M8 12V8a2 2 0 012-2h12a2 2 0 012 2v4" />
        <line x1="16" y1="6" x2="16" y2="20" />
      </svg>
    ),
  },
  {
    title: "Reformer Pilates",
    description:
      "Modern reformer cihazlarımızla derin kas gruplarını hedefleyen, duruşunuzu düzelten ve vücut farkındalığınızı artıran özel seanslar. Her seviyeye uygun programlar.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth={1.5}>
        <rect x="2" y="18" width="28" height="4" rx="1" />
        <rect x="6" y="14" width="8" height="4" rx="1" />
        <circle cx="10" cy="22" r="2" />
        <circle cx="22" cy="22" r="2" />
        <path d="M18 16h8" />
        <path d="M24 12v4" />
      </svg>
    ),
  },
  {
    title: "Yoga & Meditasyon",
    description:
      "Hatha ve Vinyasa yoga dersleri ile bedeninizi esnetin, zihninizi sakinleştirin. Nefes çalışmaları ve meditasyon uygulamalarıyla bütüncül bir denge deneyimi yaşayın.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth={1.5}>
        <circle cx="16" cy="8" r="3" />
        <path d="M16 11v6" />
        <path d="M12 20l4-3 4 3" />
        <path d="M10 26l6-6 6 6" />
        <path d="M8 17l4 3" />
        <path d="M24 17l-4 3" />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useScrollReveal();

  return (
    <section id="services" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="reveal text-center mb-20">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium">
            Hizmetler
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)]">
            Neler Sunuyoruz
          </h2>
          <p className="mt-4 text-[var(--color-text-muted)] text-[1.125rem] max-w-2xl mx-auto leading-relaxed">
            Profesyonel eğitmenlerimiz eşliğinde, ihtiyaçlarınıza özel programlarla tanışın.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        <div ref={ref} className="reveal mt-16 text-center">
          <p className="text-[var(--color-text-muted)] text-lg mb-6">
            Sizin için en uygun programı birlikte belirleyelim.
          </p>
          <a
            href="#contact"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.02] hover:shadow-lg transition-all duration-200"
          >
            Ücretsiz Danışmanlık
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${index + 1} group bg-white border border-neutral-200 rounded-2xl p-8 lg:p-10 hover:-translate-y-1.5 hover:shadow-xl hover:border-[var(--color-accent)]/30 transition-all duration-300`}
    >
      <div className="text-[var(--color-accent)] mb-6">{service.icon}</div>
      <h3 className="text-lg font-semibold text-[var(--color-text)] mb-3">
        {service.title}
      </h3>
      <p className="text-[var(--color-text-muted)] leading-relaxed">
        {service.description}
      </p>
    </div>
  );
}
