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
  },
};
export type Lang = keyof typeof TEXT;
