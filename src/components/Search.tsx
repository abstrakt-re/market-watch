import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "../briefs";
import { TEXT, formatDay, pageUrl, searchUrl, type Lang } from "../i18n";
import MatchCalendar from "./MatchCalendar";

interface Props {
  lang: Lang;
}

// One search at a time: words typed in the box, or one exact tag from a tag link.
interface Query {
  text: string;
  tag?: string;
}

// The most results drawn at once. More words narrow a long list down.
const SHOWN = 50;

function readUrl(): Query {
  const params = new URLSearchParams(window.location.search);
  const tag = params.get("tag") ?? undefined;
  return tag ? { text: "", tag } : { text: params.get("q") ?? "" };
}

// The search page. It downloads every signal once, then matches as the reader types,
// newest first. The search lives in the URL (?q= or ?tag=), so it can be shared and Back
// returns to it.
export default function Search({ lang }: Props) {
  const text = TEXT[lang];
  const [query, setQuery] = useState<Query>({ text: "" });
  const [entries, setEntries] = useState<SearchEntry[] | "error">();
  const input = useRef<HTMLInputElement>(null);

  // After the page loads: read the search from the URL, download the index, and follow
  // Back and Forward.
  useEffect(() => {
    const initial = readUrl();
    setQuery(initial);
    if (!initial.text && !initial.tag) {
      input.current?.focus();
    }
    fetch(`${import.meta.env.BASE_URL}search-index.json`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(setEntries, () => setEntries("error"));
    const onPopState = () => setQuery(readUrl());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // The EN/中文 links in the layout carry the search over, so switching language keeps it.
  // They sit outside this island, so this updates them directly whenever the search changes.
  useEffect(() => {
    for (const link of document.querySelectorAll<HTMLAnchorElement>(".language-toggle a")) {
      const url = new URL(link.href);
      url.search = window.location.search;
      link.href = url.href;
    }
  }, [query]);

  // Each signal's text in both languages and its tags, lowercased once, so a search in
  // either language finds it.
  const haystacks = useMemo(
    () =>
      Array.isArray(entries)
        ? entries.map((entry) =>
            [entry.en.title, entry.en.thesis, entry.zh?.title, entry.zh?.thesis, ...entry.tags]
              .join("\n")
              .toLowerCase(),
          )
        : [],
    [entries],
  );

  // A tag search matches that tag exactly. A text search matches signals that contain every
  // word typed. The index is newest first, so the results are too.
  const results = useMemo(() => {
    if (!Array.isArray(entries)) {
      return [];
    }
    if (query.tag) {
      const tag = query.tag.toLowerCase();
      return entries.filter((entry) => entry.tags.some((t) => t.toLowerCase() === tag));
    }
    const words = query.text.toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      return [];
    }
    return entries.filter((_, i) => words.every((word) => haystacks[i]?.includes(word)));
  }, [entries, haystacks, query]);

  // Every published day, oldest first, for the calendar.
  const dates = useMemo(
    () => (Array.isArray(entries) ? [...new Set(entries.map((entry) => entry.date))].sort() : []),
    [entries],
  );

  // Each day with a match and its top match. Results are newest first and by rank, so the
  // first result of a day is its top match.
  const matches = useMemo(() => {
    const byDay = new Map<string, SearchEntry>();
    for (const entry of results) {
      if (!byDay.has(entry.date)) {
        byDay.set(entry.date, entry);
      }
    }
    return byDay;
  }, [results]);

  // The tags used most, for a reader who hasn't searched yet.
  const popular = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of Array.isArray(entries) ? entries : []) {
      for (const tag of entry.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return [...counts]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([tag]) => tag);
  }, [entries]);

  // Typing replaces the URL; choosing a tag adds a step, so Back returns to the last search.
  function show(next: Query, addToHistory: boolean) {
    setQuery(next);
    const url = next.tag
      ? searchUrl(lang, { tag: next.tag })
      : next.text
        ? searchUrl(lang, { q: next.text })
        : pageUrl(lang, "search/");
    window.history[addToHistory ? "pushState" : "replaceState"](null, "", url);
  }

  // A tag link that searches in place. It is still a real link, so it can open in a new tab.
  function tagLink(tag: string) {
    return (
      <a
        href={searchUrl(lang, { tag })}
        lang={lang === "zh" ? "en" : undefined}
        onClick={(event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && event.button === 0) {
            event.preventDefault();
            show({ text: "", tag }, true);
            window.scrollTo({ top: 0 });
          }
        }}
      >
        {tag}
      </a>
    );
  }

  // One line under the box, read out by screen readers when it changes. Empty until the
  // reader searches, unless the index failed to load.
  const searching = Boolean(query.tag || query.text.trim());
  let status = "";
  if (entries === "error") {
    status = text.searchUnavailable;
  } else if (!searching) {
    status = "";
  } else if (!entries) {
    status = text.loading;
  } else if (results.length === 0) {
    status = text.noMatch(query.tag ?? query.text.trim());
  } else {
    status = text.found(results.length, matches.size);
  }

  return (
    <div className="search">
      <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
        <input
          ref={input}
          className="search-input"
          type="search"
          aria-label={text.search}
          placeholder={text.searchPlaceholder}
          value={query.text}
          onChange={(event) => show({ text: event.target.value }, false)}
        />
      </form>

      {query.tag && (
        <p className="search-tag">
          <span>{text.tag}</span>
          <strong lang={lang === "zh" ? "en" : undefined}>{query.tag}</strong>
          <button type="button" aria-label={text.clearTag} onClick={() => show({ text: "" }, true)}>
            ✕
          </button>
        </p>
      )}

      <div className="search-summary">
        <p className="search-status" aria-live="polite">
          {status}
          {results.length > SHOWN && ` ${text.showingNewest(SHOWN)}`}
        </p>
        {/* A new search closes the calendar: the key makes React start it afresh. */}
        {results.length > 0 && (
          <MatchCalendar
            key={query.tag ?? query.text}
            lang={lang}
            dates={dates}
            matches={matches}
          />
        )}
      </div>

      {!searching && popular.length > 0 && (
        <div className="search-popular">
          <p className="search-popular-label">{text.popularTags}</p>
          <ul className="signal-tags">
            {popular.map((tag) => (
              <li key={tag}>{tagLink(tag)}</li>
            ))}
          </ul>
        </div>
      )}

      {results.length > 0 && (
        <ol className="search-results">
          {results.slice(0, SHOWN).map((entry) => {
            // Chinese when the day was translated, otherwise English, as on the day's page.
            const fallback = lang === "zh" && !entry.zh;
            const shown = lang === "zh" && entry.zh ? entry.zh : entry.en;
            return (
              <li key={entry.id}>
                <p className="result-date">
                  <time dateTime={entry.date}>{formatDay(entry.date, lang, "short")}</time>
                </p>
                <p className="signal-title" lang={fallback ? "en" : undefined}>
                  <a href={`${pageUrl(lang, `${entry.date}/`)}#signal-${entry.id}`}>
                    {shown.title}
                  </a>
                </p>
                <p className="signal-thesis" lang={fallback ? "en" : undefined}>
                  {shown.thesis}
                </p>
                {entry.tags.length > 0 && (
                  <ul className="signal-tags" aria-label={text.tags}>
                    {entry.tags.map((tag) => (
                      <li key={tag}>{tagLink(tag)}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
