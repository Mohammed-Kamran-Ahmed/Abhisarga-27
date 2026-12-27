/*
  src/lib/format.ts
  Small display helpers shared by pages.
*/

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 200000 -> "₹2,00,000" (Indian digit grouping). */
export function formatRupees(amount: number): string {
  return inr.format(amount);
}

/** "14:30" -> "2:30 PM". Data stores 24-hour times so events sort correctly. */
export function formatTime(hhmm: string): string {
  const [hours, minutes] = hhmm.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${period}`;
}

/** Fest dates: Abhisarga 2027 runs 11-13 March 2027. */
const FEST_DAYS: Record<1 | 2 | 3, string> = {
  1: "11 March 2027",
  2: "12 March 2027",
  3: "13 March 2027",
};

/** 1 -> "Day 1, 11 March 2027". Unscheduled events say so plainly. */
export function formatDay(day: 1 | 2 | 3 | null): string {
  return day ? `Day ${day}, ${FEST_DAYS[day]}` : "Day to be announced";
}

/** 1 -> "11 March 2027". */
export function festDate(day: 1 | 2 | 3): string {
  return FEST_DAYS[day];
}
