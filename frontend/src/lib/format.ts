const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function money(value: number): string {
  return currency.format(value);
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function toISODate(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function parseISODate(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, (month ?? 1) - 1, day ?? 1);
}

export function addDays(iso: string, days: number): string {
  const date = parseISODate(iso);
  date.setDate(date.getDate() + days);
  return toISODate(date);
}

export function todayISO(): string {
  return toISODate(new Date());
}

export function formatDate(iso: string): string {
  if (!iso) {
    return "";
  }
  const date = iso.includes("T") ? new Date(iso) : parseISODate(iso);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatLongDate(iso: string): string {
  if (!iso) {
    return "";
  }
  const date = iso.includes("T") ? new Date(iso) : parseISODate(iso);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function dayLabel(iso: string): string {
  const today = todayISO();
  if (iso === today) {
    return "Today";
  }
  if (iso === addDays(today, 1)) {
    return "Tomorrow";
  }
  if (iso === addDays(today, -1)) {
    return "Yesterday";
  }
  return formatDate(iso);
}

export function timeLabel(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour}:${pad(minutes ?? 0)} ${suffix}`;
}

export function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) {
    return "Good morning";
  }
  if (hour < 18) {
    return "Good afternoon";
  }
  return "Good evening";
}

export function pluralize(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}
