import { useEffect, useState } from "react";
import { theme } from "@/lib/theme";

export interface Duration {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function diffFromNow(start: Date, now: Date): Duration {
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: Math.max(0, hours),
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
  };
}

/**
 * Ticks every second, counting up from the relationship start date defined
 * once in lib/theme.ts. Returns null on the very first render (before the
 * client clock is available) so callers can render a stable placeholder and
 * avoid a hydration mismatch.
 */
export function useLoveCounter(): Duration | null {
  const [duration, setDuration] = useState<Duration | null>(null);

  useEffect(() => {
    const start = new Date(theme.relationshipStartDate);

    const tick = () => setDuration(diffFromNow(start, new Date()));
    tick();

    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return duration;
}
