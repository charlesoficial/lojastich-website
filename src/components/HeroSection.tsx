const HeroSection = () => {
  return (
    <section className="py-10 md:py-14 text-center relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-6 left-1/4 w-16 h-16 rounded-full bg-accent opacity-60" />
      <div className="absolute top-4 right-1/4 w-12 h-12 rounded-full bg-accent opacity-40" />

      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-foreground uppercase tracking-wider animate-fade-in-up relative z-10">
        O Presente Perfeito
      </h1>
      <p
        className="mt-3 text-sm md:text-base uppercase tracking-[0.3em] text-muted-foreground animate-fade-in-up relative z-10"
        style={{ animationDelay: "0.15s" }}
      >
        Oferta de lançamento somente hoje
      </p>

      {/* Countdown-style urgency */}
      <div
        className="mt-6 flex justify-center gap-4 animate-fade-in-up relative z-10"
        style={{ animationDelay: "0.3s" }}
      >
        {[
          { value: "06", label: "Horas" },
          { value: "42", label: "Min" },
          { value: "18", label: "Seg" },
        ].map((t) => (
          <div key={t.label} className="flex flex-col items-center">
            <span className="bg-foreground text-background font-display font-bold text-xl w-12 h-12 flex items-center justify-center rounded-lg">
              {t.value}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">
              {t.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
