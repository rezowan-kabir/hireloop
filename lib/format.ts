/**
 * Pure display formatters shared by the job tables.
 * No React and no I/O — safe to import anywhere.
 */

/** "per hour" → "hr", "per year" → "yr" (salary column suffix). */
export const frequencyShort: Record<string, string> = {
  "per hour": "hr",
  "per day": "day",
  "per month": "mo",
  "per year": "yr",
};

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "90000" → "90k", "25" → "25" (form stores raw numbers as strings). */
export function formatSalary(value: string) {
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  if (n >= 1000) {
    const k = n / 1000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return `${n}`;
}

/** 1248 → "1.2k", 432 → "432" (compact counts shown on filter rows). */
export function formatCount(value: number) {
  if (value < 1000) return String(value);
  const k = value / 1000;
  return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
}

/** "2025-05-30" → "May 30, 2025" (parsed manually to avoid UTC drift). */
export function formatDeadline(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${monthNames[m - 1]} ${String(d).padStart(2, "0")}, ${y}`;
}
