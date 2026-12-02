import { useState, useEffect } from "react";
import { differenceInSeconds } from "date-fns";
import { cn } from "@/lib/utils";

interface CountdownProps {
  targetDate: Date;
  className?: string;
}

export function Countdown({ targetDate, className }: CountdownProps) {
  const calculateTimeLeft = () => {
    const now = new Date();
    const totalSeconds = differenceInSeconds(targetDate, now);
    
    if (totalSeconds <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    const days = Math.floor(totalSeconds / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;
    
    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div role="timer" aria-label="Time until our Nikkah" className={cn("mx-auto grid w-full max-w-sm grid-cols-4 gap-2 sm:gap-3", className)}>
      <TimeBox value={timeLeft.days} label="Days" />
      <TimeBox value={timeLeft.hours} label="Hrs" />
      <TimeBox value={timeLeft.minutes} label="Min" />
      <TimeBox value={timeLeft.seconds} label="Sec" />
    </div>
  );
}

function TimeBox({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex min-w-0 flex-col items-center rounded-xl border border-primary/10 bg-white px-1 py-3">
      <div className="flex items-center justify-center">
        <span className="text-3xl sm:text-4xl font-display font-medium tabular-nums leading-none text-primary">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="mt-2 text-sm text-stone-600">
        {label}
      </span>
    </div>
  );
}
