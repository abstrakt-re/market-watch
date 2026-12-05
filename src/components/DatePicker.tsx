import { useEffect, useId, useMemo, useRef, useState } from "react";
import { DayPicker } from "@daypicker/react";
import { zhCN } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import { TEXT, formatDay, pageUrl, type Lang } from "../i18n";

interface Props {
  lang: Lang;
  // Every published day, oldest first, and the day this page shows, all as YYYY-MM-DD.
  dates: string[];
  day: string;
}

// The calendar counts days in the reader's own time zone, so a YYYY-MM-DD day becomes local
// midnight, and back.
function toDate(day: string): Date {
  const [year = 0, month = 1, date = 1] = day.split("-").map(Number);
  return new Date(year, month - 1, date);
}

function toDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// The dateline's date. Clicking it opens a calendar of the archive: a day with a brief opens
// its page, and any other day says it has none.
export default function DatePicker({ lang, dates, day }: Props) {
  const text = TEXT[lang];
  const [open, setOpen] = useState(false);
  // A day the reader picked that has no brief.
  const [missing, setMissing] = useState<string>();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const published = useMemo(() => new Set(dates), [dates]);
  const first = toDate(dates[0] ?? day);
  const last = toDate(dates.at(-1) ?? day);

  function close(returnFocus: boolean) {
    setOpen(false);
    setMissing(undefined);
    if (returnFocus) {
      button.current?.focus();
    }
  }

  // While open, Escape or a click outside the calendar closes it.
  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close(true);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) {
        close(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function choose(date: Date) {
    const chosen = toDay(date);
    if (chosen === day) {
      close(true);
    } else if (published.has(chosen)) {
      window.location.assign(pageUrl(lang, `${chosen}/`));
    } else {
      setMissing(chosen);
    }
  }

  return (
    <div className="date-picker" ref={root}>
      <button
        ref={button}
        type="button"
        className="brief-date date-button"
        title={text.chooseDate}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => (open ? close(false) : setOpen(true))}
      >
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">
          <rect
            x="3"
            y="5"
            width="18"
            height="16"
            rx="1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          />
          <path d="M3 10h18M8 2.5v5M16 2.5v5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        <time dateTime={day}>{formatDay(day, lang, "short")}</time>
      </button>
      {open && (
        <div className="calendar-panel" id={panelId} role="dialog" aria-label={text.chooseDate}>
          <DayPicker
            mode="single"
            required
            selected={toDate(day)}
            onSelect={(_selected, triggerDate) => choose(triggerDate)}
            defaultMonth={toDate(day)}
            startMonth={first}
            endMonth={last}
            disabled={[{ before: first }, { after: last }]}
            modifiers={{ published: (date: Date) => published.has(toDay(date)) }}
            modifiersClassNames={{ published: "published" }}
            locale={lang === "zh" ? zhCN : undefined}
            autoFocus
            footer={
              missing ? text.noBrief.replace("{date}", formatDay(missing, lang)) : text.calendarKey
            }
          />
        </div>
      )}
    </div>
  );
}
