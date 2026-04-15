import { ramadanTimes } from "@/data/ramadanTimes";

const TimetableSection = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-center text-gold-gradient mb-2">
          Daily Timetable
        </h2>
        <p className="text-center text-muted-foreground mb-10">
          Sehri & Iftar times for Karachi — Ramadan 1447 AH
        </p>

        {/* Header */}
        <div className="hidden md:grid grid-cols-4 gap-4 px-6 py-3 text-sm font-sans uppercase tracking-wider text-muted-foreground border-b border-gold mb-2">
          <span>Day</span>
          <span>Date</span>
          <span>Sehri</span>
          <span>Iftar</span>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block space-y-1">
          {ramadanTimes.map((day) => (
            <div
              key={day.day}
              className="grid grid-cols-4 gap-4 px-6 py-4 rounded-lg hover:bg-secondary/50 transition-colors group"
            >
              <span className="text-primary font-serif text-lg font-bold">{day.day}</span>
              <span className="text-foreground">{day.date}, 2026</span>
              <span className="text-foreground font-medium">{day.sehri}</span>
              <span className="text-primary font-semibold">{day.iftar}</span>
            </div>
          ))}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {ramadanTimes.map((day) => (
            <div
              key={day.day}
              className="bg-card border border-gold rounded-lg p-4 space-y-3"
            >
              <div className="flex justify-between items-center">
                <span className="text-primary font-serif text-xl font-bold">Day {day.day}</span>
                <span className="text-muted-foreground text-sm">{day.date}, 2026</span>
              </div>
              <div className="flex justify-between">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Sehri</div>
                  <div className="text-foreground font-medium text-lg">{day.sehri}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">Iftar</div>
                  <div className="text-primary font-semibold text-lg">{day.iftar}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimetableSection;
