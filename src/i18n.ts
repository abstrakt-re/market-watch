export const TEXT = {
  en: {
    htmlLang: "en",
    eyebrow: "Daily market signals",
    newsletter: "Newsletter",
    rss: "RSS",
    credit: "Market Watch is brought to you by Abstrakt Re",
    contact: "(contact AT abstraktre.com).",
    results: "Market signals",
    empty: "No signals yet.",
    updated: "Last updated: ",
  },
  // Brackets here are half-width "()". Full-width "（）" carry a blank half that Chrome
  // trims and Safari doesn't, so spacing around them differed between browsers.
  zh: {
    htmlLang: "zh-Hans",
    eyebrow: "每日市场信号",
    newsletter: "英文邮件订阅",
    rss: "RSS (英文)",
    credit: "Market Watch 由 Abstrakt Re 出品",
    contact: "(联系：contact AT abstraktre.com)。",
    results: "市场信号",
    empty: "暂无消息。",
    updated: "最后更新：",
  },
};
export type Lang = keyof typeof TEXT;

// A page's URL in a language. `path` is the part after the language's root:
// pageUrl("zh", "2026-11-13/") is "/market-watch/zh/2026-11-13/".
export function pageUrl(lang: Lang, path = ""): string {
  const root = lang === "zh" ? "zh/" : "";
  return `${import.meta.env.BASE_URL}${root}${path}`;
}

// A brief's date is a calendar day, not a moment, so it is read and shown in UTC. In any
// other zone, midnight UTC can fall on the day before.
const DAY_FORMAT = {
  en: new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  zh: new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "UTC",
  }),
};

// "2026-11-13" becomes "Friday, November 13, 2026" or "2026年11月13日星期五".
export function formatDay(date: string, lang: Lang): string {
  return DAY_FORMAT[lang].format(new Date(`${date}T00:00:00Z`));
}

// Shown in Eastern time, whatever time zone the build machine uses.
const UPDATED_FORMAT = {
  en: new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
    timeZoneName: "short",
  }),
  zh: new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "America/New_York",
  }),
};

export function formatUpdated(date: Date, lang: Lang): string {
  const time = UPDATED_FORMAT[lang].format(date);
  return lang === "zh" ? `${time} (美东时间)` : time;
}
