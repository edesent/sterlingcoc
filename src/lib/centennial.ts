import { centennial, months } from "./site";
import { nowInChurch } from "./schedule";

export type Phase = "before" | "during" | "after";

/** Where the church is in its centennial year, read in the church's own time zone. */
export function centennialStatus() {
  const today = nowInChurch().date;
  const ym = today.slice(0, 7);
  const first = months[0].ym;
  const last = months[months.length - 1].ym;
  const phase: Phase = ym < first ? "before" : ym > last ? "after" : "during";
  const lit = phase === "before" ? 0 : phase === "after" ? months.length : months.filter((m) => m.ym <= ym).length;
  const current = phase === "during" ? Math.max(0, lit - 1) : phase === "after" ? months.length - 1 : 0;
  const daysToService = Math.round(
    (Date.parse(`${centennial.serviceDate}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`)) / 86400000,
  );
  return { phase, lit, current, daysToService, today };
}
