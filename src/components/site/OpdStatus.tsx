import { useEffect, useState } from "react";
import { useLang } from "@/lib/lang-context";
import { pageText } from "@/lib/page-i18n";

const DAY: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

type StatusKey = "until2" | "until6" | "until12" | "opens4" | "opensToday" | "opensTomorrow";
type Status = { open: boolean; detailKey: StatusKey };

/** OPD: Mon–Fri 8 AM–2 PM & 4 PM–6 PM, Sat & Sun 8 AM–12 noon (India time). */
function getStatus(): Status {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = DAY[get("weekday")] ?? 0;
  let hour = parseInt(get("hour"), 10);
  if (hour === 24) hour = 0;
  const minutes = hour * 60 + parseInt(get("minute"), 10);

  const weekend = day === 0 || day === 6;

  if (minutes < 8 * 60) {
    return { open: false, detailKey: "opensToday" };
  }

  if (weekend) {
    return minutes < 12 * 60
      ? { open: true, detailKey: "until12" }
      : { open: false, detailKey: "opensTomorrow" };
  }

  if (minutes < 14 * 60) {
    return { open: true, detailKey: "until2" };
  }
  if (minutes < 16 * 60) {
    return { open: false, detailKey: "opens4" };
  }
  if (minutes < 18 * 60) {
    return { open: true, detailKey: "until6" };
  }
  return { open: false, detailKey: "opensTomorrow" };
}

/** A small live badge: "OPD is open now · until 2 PM". Renders only in the browser. */
export function OpdStatus() {
  const { lang } = useLang();
  const o = pageText[lang].opd;
  const [s, setS] = useState<Status | null>(null);

  useEffect(() => {
    const update = () => setS(getStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!s) return null;

  const detail = o[s.detailKey];

  return (
    <div
      role="status"
      className="inline-flex items-center gap-3 rounded-full bg-card px-4 py-2 text-sm font-semibold shadow-card"
    >
      <span className="relative flex h-3 w-3">
        {s.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
        )}
        <span
          className={`relative inline-flex h-3 w-3 rounded-full ${s.open ? "bg-emerald-500" : "bg-muted-foreground"}`}
        />
      </span>
      <span className="text-foreground">{s.open ? o.openNow : o.closedNow}</span>
      <span className="font-normal text-muted-foreground">{detail}</span>
    </div>
  );
}
