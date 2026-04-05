"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    name: "Elif Yılmaz",
    text: "His Pilates'e başladığımdan beri kendimi çok daha enerjik ve sağlıklı hissediyorum. Eğitmenler son derece ilgili ve profesyonel. Stüdyonun atmosferi harika!",
  },
  {
    name: "Merve Kaya",
    text: "Reformer pilates dersleri gerçekten muhteşem. Beşiktaş'ın merkezinde böyle kaliteli bir stüdyo bulmak büyük şans. Herkese gönül rahatlığıyla tavsiye ederim.",
  },
  {
    name: "Ayşe Demir",
    text: "Uzun süredir bel ağrısı çekiyordum, düzenli pilates dersleri sayesinde ağrılarım büyük ölçüde azaldı. Eğitmenlerimiz programı tam da ihtiyacıma göre hazırladı.",
  },
];

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 text-[var(--color-accent)]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const headingRef = useScrollReveal();

  return (
    <section id="reviews" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div ref={headingRef} className="reveal text-center mb-20">
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium">
            Yorumlar
          </span>
          <div className="mt-6 font-[family-name:var(--font-playfair)] text-[5rem] md:text-[6rem] font-bold text-[var(--color-text)] leading-none">
            4.0
          </div>
          <div className="flex justify-center mt-3">
            <Stars />
          </div>
          <p className="mt-3 text-[var(--color-text-muted)] text-lg">
            Google üzerinden değerlendirildi
          </p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <ReviewCard key={review.name} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  index,
}: {
  review: (typeof reviews)[number];
  index: number;
}) {
  const ref = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${index + 1} bg-white rounded-2xl shadow-sm p-8 relative`}
    >
      {/* Large decorative quote */}
      <svg
        className="absolute top-6 right-6 w-12 h-12 text-[var(--color-accent)] opacity-20"
        fill="currentColor"
        viewBox="0 0 32 32"
      >
        <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2V8zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2V8z" />
      </svg>

      <p className="italic text-[var(--color-text)] leading-relaxed mb-6 relative z-10">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-[var(--color-text)] text-sm">
            {review.name}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
            Google Yorumu
          </p>
        </div>
        <Stars />
      </div>
    </div>
  );
}
