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
