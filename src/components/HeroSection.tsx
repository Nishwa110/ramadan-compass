import crescentMoon from "@/assets/crescent-moon.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center overflow-hidden px-4">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={crescentMoon}
          alt="Golden crescent moon"
          className="w-full h-full object-cover opacity-40"
          width={1920}
          height={800}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto space-y-6">
        <p className="text-primary font-serif text-lg md:text-xl tracking-wide animate-pulse-glow">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-gold-gradient leading-tight">
          Ramadan 2026
        </h1>
        <p className="text-secondary-foreground text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
          Ramadan Mubarak! May this blessed month bring you peace, prosperity, and 
          closeness to Allah ﷻ. Here are the Sehri & Iftar times for Karachi.
        </p>
        <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Karachi, Pakistan</span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
