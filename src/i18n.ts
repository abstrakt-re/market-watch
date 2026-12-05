export const TEXT = {
  en: {
    htmlLang: "en",
    eyebrow: "Daily market signals",
    newsletter: "Newsletter",
    rss: "RSS",
    credit: "Market Watch is brought to you by Abstrakt Re",
    contact: "(contact AT abstraktre.com).",
    results: "Current market signals",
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
    results: "今日市场信号",
    empty: "暂无消息。",
    updated: "最后更新：",
  },
};
export type Lang = keyof typeof TEXT;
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
