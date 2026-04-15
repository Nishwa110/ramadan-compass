import { useState, useEffect } from "react";
import { ramadanTimes } from "@/data/ramadanTimes";

const parseTime = (timeStr: string, dateStr: string): Date => {
  const year = 2026;
  const [time, period] = timeStr.split(" ");
  const [rawHours, minutes] = time.split(":").map(Number);
  let hours = rawHours;
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  const monthDay = dateStr.split(" ");
  const months: Record<string, number> = { Jan: 0, Feb: 1, Mar: 2, Apr: 3 };
  const month = months[monthDay[0]];
  const day = parseInt(monthDay[1]);

  return new Date(year, month, day, hours, minutes);
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [nextEvent, setNextEvent] = useState<{ type: string; time: string } | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      let closest: { type: string; time: Date; timeStr: string } | null = null;

      for (const day of ramadanTimes) {
        const sehriTime = parseTime(day.sehri, day.date);
        const iftarTime = parseTime(day.iftar, day.date);

        if (sehriTime > now) {
          if (!closest || sehriTime < closest.time) {
            closest = { type: "Sehri", time: sehriTime, timeStr: day.sehri };
          }
        }
        if (iftarTime > now) {
          if (!closest || iftarTime < closest.time) {
            closest = { type: "Iftar", time: iftarTime, timeStr: day.iftar };
          }
        }
      }

      if (closest) {
        const diff = closest.time.getTime() - now.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ hours, minutes, seconds });
        setNextEvent({ type: closest.type, time: closest.timeStr });
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!nextEvent) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground font-serif text-xl">Ramadan 2026 has concluded. May Allah accept your fasts.</p>
      </div>
    );
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="py-12 px-4">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <h2 className="font-serif text-2xl md:text-3xl text-gold-gradient">
          Next {nextEvent.type} at {nextEvent.time}
        </h2>
        <div className="flex justify-center gap-4 md:gap-6">
          {[
            { value: pad(timeLeft.hours), label: "Hours" },
            { value: pad(timeLeft.minutes), label: "Minutes" },
            { value: pad(timeLeft.seconds), label: "Seconds" },
          ].map((item) => (
            <div key={item.label} className="bg-card border border-gold rounded-lg p-4 md:p-6 min-w-[80px] md:min-w-[100px] glow-gold">
              <div className="text-3xl md:text-5xl font-bold text-primary font-serif">
                {item.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1 font-sans uppercase tracking-wider">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownTimer;
