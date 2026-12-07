export const TEXT = {
  en: {
    htmlLang: "en",
    // The masthead and page titles. Email, RSS and the podcast use the English name.
    name: "Wave Log",
    ogLocale: "en_US",
    description: "A daily TL;DR on big news for markets, across tech, business and the economy.",
    // Between the day's headlines in its search summary.
    listSeparator: "; ",
    eyebrow: "A daily TL;DR on big news for markets",
    newsletter: "Newsletter",
    rss: "RSS",
    credit: "Wave Log is brought to you by Abstrakt Re",
    contact: "(contact AT abstraktre.com).",
    results: "Market signals",
    empty: "No signals yet.",
    updated: "Last updated: ",
    dates: "Briefs by date",
    previous: "Previous brief: ",
    next: "Next brief: ",
    tags: "Tags",
    chooseDate: "Choose a date",
    // {date} is replaced with the day.
    noBrief: "No brief for {date}.",
    search: "Search",
    searchPlaceholder: "Search signals: Nvidia, Treasury…",
    popularTags: "Popular tags",
    loading: "Loading…",
    searchUnavailable: "Search is unavailable right now.",
    tag: "Tag",
    clearTag: "Clear tag",
    found: (signals: number, days: number) =>
      `${signals} ${signals === 1 ? "signal" : "signals"} on ${days} ${days === 1 ? "day" : "days"}`,
    noMatch: (query: string) => `No signals match “${query}”.`,
    showingNewest: (shown: number) => `Showing the newest ${shown}. Add words to narrow it down.`,
    showCalendar: "Show on calendar",
  },
  // Brackets here are half-width "()". Full-width "（）" carry a blank half that Chrome
  // trims and Safari doesn't, so spacing around them differed between browsers.
  zh: {
    htmlLang: "zh-Hans",
    name: "观潮日志",
    ogLocale: "zh_CN",
    description: "每日速览牵动市场的科技、商业与经济要闻。",
    listSeparator: "；",
    eyebrow: "每日速览，市场要闻",
    newsletter: "英文邮件订阅",
    rss: "RSS (英文)",
    credit: "观潮日志由 Abstrakt Re 出品",
    contact: "(联系：contact AT abstraktre.com)。",
    results: "市场信号",
    empty: "暂无消息。",
    updated: "最后更新：",
    dates: "按日期浏览",
    previous: "上一期：",
    next: "下一期：",
    tags: "标签",
    chooseDate: "选择日期",
    noBrief: "{date}无简报。",
    search: "搜索",
    searchPlaceholder: "搜索消息：英伟达, 美债…",
    popularTags: "常见标签",
    loading: "加载中…",
    searchUnavailable: "搜索暂时无法使用。",
    tag: "标签",
    clearTag: "清除标签",
    found: (signals: number, days: number) => `共 ${signals} 条消息，涉及 ${days} 天`,
    noMatch: (query: string) => `没有与“${query}”相关的消息。`,
    showingNewest: (shown: number) => `仅显示最新的 ${shown} 条，可添加关键词缩小范围。`,
    showCalendar: "在日历中查看",
  },
};
export type Lang = keyof typeof TEXT;

// A page's URL in a language. `path` is the part after the language's root:
// pageUrl("zh", "2026-11-13/") is "/wave-log/zh/2026-11-13/".
export function pageUrl(lang: Lang, path = ""): string {
  const root = lang === "zh" ? "zh/" : "";
  return `${import.meta.env.BASE_URL}${root}${path}`;
}

// The search page in a language, with a search in its URL:
// searchUrl("en", { tag: "Jensen Huang" }) is "/wave-log/search/?tag=Jensen+Huang".
export function searchUrl(lang: Lang, search: { q: string } | { tag: string }): string {
  return `${pageUrl(lang, "search/")}?${new URLSearchParams(search)}`;
}

// A brief's date is a calendar day, not a moment, so it is read and shown in UTC. In any
// other zone, midnight UTC can fall on the day before.
const DAY_FORMAT = {
  // For titles and screen readers: "Friday, November 13, 2026".
  long: new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  // For the dateline: "Fri, Nov 13, 2026" is 16 or 17 characters every day, where the long
  // form runs from 21 to 29.
  short: new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }),
  // Chinese is about the same length every day already: "2026年11月13日星期五".
  zh: new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
    timeZone: "UTC",
  }),
};

// "2026-11-13" as a day in the page's language. English has a long and a short form.
export function formatDay(date: string, lang: Lang, length: "long" | "short" = "long"): string {
  const format = lang === "zh" ? DAY_FORMAT.zh : DAY_FORMAT[length];
  return format.format(new Date(`${date}T00:00:00Z`));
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
