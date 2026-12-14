export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

export function workingDaysBetween(fromIso: string, toIso: string): number {
  const start = parseIsoDate(fromIso);
  const end = parseIsoDate(toIso);
  if (!start || !end || end <= start) return 0;
  let count = 0;
  const cursor = new Date(start);
  cursor.setDate(cursor.getDate() + 1);
  while (cursor <= end) {
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) count += 1;
    cursor.setDate(cursor.getDate() + 1);
  }
  return count;
}

export function addWorkingDays(fromIso: string, days: number): string {
  const start = parseIsoDate(fromIso);
  if (!start) return fromIso;
  const cursor = new Date(start);
  let left = days;
  while (left > 0) {
    cursor.setDate(cursor.getDate() + 1);
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) left -= 1;
  }
  return toIsoDate(cursor);
}

export function addCalendarDays(fromIso: string, days: number): string {
  const start = parseIsoDate(fromIso);
  if (!start) return fromIso;
  start.setDate(start.getDate() + days);
  return toIsoDate(start);
}

export function formatLongDate(iso: string): string {
  const date = parseIsoDate(iso);
  if (!date) return iso;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatGbp(pence: number): string {
  const negative = pence < 0;
  const absolute = Math.abs(Math.round(pence));
  const pounds = Math.floor(absolute / 100);
  const pennies = absolute % 100;
  const body = `${pounds.toLocaleString("en-GB")}.${pennies.toString().padStart(2, "0")}`;
  return `${negative ? "−" : ""}£${body}`;
}

export function formatHours(seconds: number): string {
  const tenths = Math.round(seconds / 360);
  const whole = Math.floor(tenths / 10);
  return `${whole}.${tenths % 10} h`;
}
