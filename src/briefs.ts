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
