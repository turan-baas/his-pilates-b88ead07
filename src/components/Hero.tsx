export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1920&q=80"
          alt="Pilates studio session"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" />
        {/* Subtle accent gradient at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Pre-heading accent line */}
        <div className="animate-fade-in-up flex items-center justify-center gap-4 mb-8">
          <div className="w-12 h-[1px] bg-[var(--color-accent)]" />
          <span className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.2em] font-medium">
            Beşiktaş, İstanbul
          </span>
          <div className="w-12 h-[1px] bg-[var(--color-accent)]" />
        </div>

        {/* Main heading */}
        <h1 className="animate-fade-in-up-delay-1 font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white tracking-[-0.03em] leading-[1.05]">
          His{" "}
          <span className="text-[var(--color-accent)]">Pilates</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in-up-delay-2 mt-6 text-white/60 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-light">
          Bedeninizi ve zihninizi dengeye kavuşturun. Profesyonel eğitmenler eşliğinde kendinizi yeniden keşfedin.
        </p>

        {/* CTA */}
        <div className="animate-fade-in-up-delay-3 mt-10">
          <a
            href="#services"
            className="inline-block bg-[var(--color-accent)] text-white text-sm uppercase tracking-[0.15em] font-medium px-10 py-4 rounded-full hover:bg-[var(--color-accent-dark)] hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
          >
            Keşfedin
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" />
    </section>
  );
}
