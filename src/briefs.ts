import { getCollection, getEntry } from "astro:content";
import type { Lang } from "./i18n";

// Every published date, oldest first. IDs are YYYY-MM-DD, so sorting them as text sorts
// them by date.
export async function briefDates(): Promise<string[]> {
  const briefs = await getCollection("briefs");
  return briefs.map((brief) => brief.id).sort();
}

// A day's brief in a language, or undefined if that day has none. English is the source:
// the Chinese brief is used only when it was translated from that same English brief (same
// generated_at). Otherwise a Chinese page shows English, with englishFallback set.
export async function loadBrief(date: string, lang: Lang) {
  const english = await getEntry("briefs", date);
  if (!english) {
    return undefined;
  }
  // Not getEntry: it warns about a missing entry, and the first days have no translation.
  const chinese =
    lang === "zh"
      ? (await getCollection("briefsZh")).find((entry) => entry.id === date)
      : undefined;
  if (chinese && chinese.data.generated_at.getTime() === english.data.generated_at.getTime()) {
    return { brief: chinese.data, englishFallback: false };
  }
  return { brief: english.data, englishFallback: lang === "zh" };
}

// One signal in the search page's data, with its text in both languages so a search in
// either language finds it.
export interface SearchEntry {
  date: string;
  rank: number;
  id: string;
  tags: string[];
  en: { title: string; thesis: string };
  // Only when the day has a Chinese brief translated from this English one.
  zh?: { title: string; thesis: string };
}

// Every signal of every brief, newest day first and by rank within a day.
export async function searchEntries(): Promise<SearchEntry[]> {
  const entries: SearchEntry[] = [];
  for (const date of (await briefDates()).reverse()) {
    const english = await loadBrief(date, "en");
    const chinese = await loadBrief(date, "zh");
    const translated = chinese && !chinese.englishFallback ? chinese.brief.signals : [];
    for (const signal of english?.brief.signals ?? []) {
      const entry: SearchEntry = {
        date,
        rank: signal.rank,
        id: signal.id,
        tags: signal.tags,
        en: { title: signal.title, thesis: signal.thesis },
      };
      // A translated signal keeps its English id.
      const zh = translated.find((candidate) => candidate.id === signal.id);
      if (zh) {
        entry.zh = { title: zh.title, thesis: zh.thesis };
      }
      entries.push(entry);
    }
  }
  return entries;
}
