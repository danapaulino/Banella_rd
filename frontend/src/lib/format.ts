import { activeLang, translate } from "./i18n";

const CURRENCY = "USD";

function locale(): string {
  return activeLang() === "es" ? "es-ES" : "en-US";
}

export function money(value: number): string {
  return new Intl.NumberFormat(locale(), {
    style: "currency",
    currency: CURRENCY,
  }).format(value);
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
  return date.toLocaleDateString(locale(), {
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
  return date.toLocaleDateString(locale(), {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function dayLabel(iso: string): string {
  const today = todayISO();
  if (iso === today) {
    return translate(activeLang(), "date.today");
  }
  if (iso === addDays(today, 1)) {
    return translate(activeLang(), "date.tomorrow");
  }
  if (iso === addDays(today, -1)) {
    return translate(activeLang(), "date.yesterday");
  }
  return formatDate(iso);
}

export function timeLabel(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  return new Date(2000, 0, 1, hours ?? 0, minutes ?? 0).toLocaleTimeString(
    locale(),
    { hour: "numeric", minute: "2-digit" },
  );
}

export function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) {
    return translate(activeLang(), "greeting.morning");
  }
  if (hour < 18) {
    return translate(activeLang(), "greeting.afternoon");
  }
  return translate(activeLang(), "greeting.evening");
}

export function pluralize(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}
