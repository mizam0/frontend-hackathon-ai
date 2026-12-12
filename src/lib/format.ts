import type { Money } from "@/types/order";

export const toNumber = (v: Money | null | undefined) => (v == null ? 0 : Number(v));

export const formatMoney = (v: Money | null | undefined) =>
    v == null ? "—" : `${new Intl.NumberFormat("ru-RU").format(Math.round(Number(v)))} ₽`;

export const formatDate = (iso: string | null | undefined) =>
    iso ? new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" }).format(new Date(iso)) : "—";

export const formatDateTime = (iso: string | null | undefined) =>
    iso
        ? new Intl.DateTimeFormat("ru-RU", {
              day: "numeric",
              month: "short",
              hour: "2-digit",
              minute: "2-digit",
          }).format(new Date(iso))
        : "—";

export const formatDuration = (ms: number) => {
    if (ms <= 0) return "00:00:00";
    const s = Math.floor(ms / 1000);
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
};

export const formatBytes = (n: number) =>
    n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} МБ` : `${Math.max(1, Math.round(n / 1024))} КБ`;

export const daysWord = (n: number) => {
    const m = Math.abs(n) % 100;
    const l = m % 10;
    if (m > 10 && m < 20) return "дней";
    if (l === 1) return "день";
    if (l >= 2 && l <= 4) return "дня";
    return "дней";
};
