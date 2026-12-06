import { useId, useMemo } from "react";
import { DayPicker } from "@daypicker/react";
import { zhCN } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import type { SearchEntry } from "../briefs";
import { TEXT, pageUrl, type Lang } from "../i18n";
import { CalendarIcon, toDate, toDay, usePopover } from "./calendar";

interface Props {
  lang: Lang;
  // Every published day, oldest first, as YYYY-MM-DD.
  dates: string[];
  // Each day with a match, newest first, and its top match.
  matches: Map<string, SearchEntry>;
}

// "Show on calendar": the archive calendar with a dot on each day that has a match. A day
// with a match opens at its top match; any other published day opens its page.
export default function MatchCalendar({ lang, dates, matches }: Props) {
  const text = TEXT[lang];
  const { open, setOpen, root, button } = usePopover();
  const panelId = useId();

  const published = useMemo(() => new Set(dates), [dates]);
  const first = toDate(dates[0] ?? "");
  const last = toDate(dates.at(-1) ?? "");
  // Opens on the month of the newest match.
  const newest = matches.keys().next().value;

  function openDay(date: Date) {
    const day = toDay(date);
    const match = matches.get(day);
    const page = pageUrl(lang, `${day}/`);
    window.location.assign(match ? `${page}#signal-${match.id}` : page);
  }

  return (
    <div className="match-calendar" ref={root}>
      <button
        ref={button}
        type="button"
        className="calendar-button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen(!open)}
      >
        <CalendarIcon />
        <span>{text.showCalendar}</span>
      </button>
      {open && (
        <div className="calendar-panel" id={panelId} role="dialog" aria-label={text.showCalendar}>
          <DayPicker
            defaultMonth={newest ? toDate(newest) : last}
            startMonth={first}
            endMonth={last}
            disabled={(date: Date) => !published.has(toDay(date))}
            // Days with a brief are bold, as in the dateline's calendar, and a dot marks each day
            // with a match. No legend: the dots read for themselves.
            modifiers={{
              published: (date: Date) => published.has(toDay(date)),
              match: (date: Date) => matches.has(toDay(date)),
            }}
            modifiersClassNames={{ published: "published", match: "match" }}
            onDayClick={(date, modifiers) => {
              if (!modifiers.disabled) {
                openDay(date);
              }
            }}
            locale={lang === "zh" ? zhCN : undefined}
            autoFocus
          />
        </div>
      )}
    </div>
  );
}
