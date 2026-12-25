/**
 * Native app reminder helpers — NO Google OAuth required!
 * Supports:
 * 1) Universal .ics calendar download (works on Apple Calendar, Google Calendar, Outlook, Android)
 * 2) Native browser notification request (Web Notifications API)
 */

export function downloadDailyReminderICS(params: {
  userName: string;
  startTime: string; // "HH:MM"
  durationMin: number;
}): void {
  if (typeof window === "undefined") return;

  const [hStr, mStr] = params.startTime.split(":");
  const hour = Number(hStr) || 19;
  const minute = Number(mStr) || 30;

  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0);
  const end = new Date(start.getTime() + params.durationMin * 60 * 1000);

  const pad = (n: number) => String(n).padStart(2, "0");
  const fmt = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(
      d.getMinutes()
    )}00`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EnglishFlow//Daily Habit Reminder//ES",
    "BEGIN:VEVENT",
    `UID:englishflow-daily-${Date.now()}@englishflow.app`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    "RRULE:FREQ=DAILY",
    `SUMMARY:EnglishFlow · Práctica de inglés (${params.durationMin}m)`,
    `DESCRIPTION:¡Hola ${params.userName || ""}! Es momento de tu práctica diaria en EnglishFlow. Si hoy estás ocupado, activa el Modo Express de 10 minutos.`,
    "BEGIN:VALARM",
    "TRIGGER:-PT10M",
    "ACTION:DISPLAY",
    "DESCRIPTION:Tu sesión de EnglishFlow empieza en 10 minutos",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "EnglishFlow-Recordatorio-Diario.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export async function requestAppNotifications(): Promise<
  "granted" | "denied" | "unsupported"
> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  if (Notification.permission === "granted") {
    return "granted";
  }
  const result = await Notification.requestPermission();
  return result === "granted" ? "granted" : "denied";
}
