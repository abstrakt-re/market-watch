import { useId, useMemo, useState } from "react";
import { DayPicker } from "@daypicker/react";
import { zhCN } from "@daypicker/react/locale";
import "@daypicker/react/style.css";
import { TEXT, formatDay, pageUrl, type Lang } from "../i18n";
import { CalendarIcon, toDate, toDay, usePopover } from "./calendar";

interface Props {
  lang: Lang;
  // Every published day, oldest first, and the day this page shows, all as YYYY-MM-DD.
  dates: string[];
  day: string;
}

// The dateline's date. Clicking it opens a calendar of the archive: a day with a brief opens
// its page, and any other day says it has none.
export default function DatePicker({ lang, dates, day }: Props) {
  const text = TEXT[lang];
  const { open, setOpen, close, root, button } = usePopover();
  // A day the reader picked that has no brief.
  const [missing, setMissing] = useState<string>();
  const panelId = useId();

  const published = useMemo(() => new Set(dates), [dates]);
  const first = toDate(dates[0] ?? day);
  const last = toDate(dates.at(-1) ?? day);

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
        onClick={() => {
          setMissing(undefined);
          setOpen(!open);
        }}
      >
        <CalendarIcon />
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
            // Days with a brief are bold, other days muted. No legend: the bold reads for itself.
            modifiers={{ published: (date: Date) => published.has(toDay(date)) }}
            modifiersClassNames={{ published: "published" }}
            locale={lang === "zh" ? zhCN : undefined}
            autoFocus
            // The footer is a live region, so screen readers read out "No brief for …". It stays
            // in place, empty, until then: a live region added together with its text may not
            // be read out.
            footer={
              <span>{missing && text.noBrief.replace("{date}", formatDay(missing, lang))}</span>
            }
          />
        </div>
      )}
    </div>
  );
}
