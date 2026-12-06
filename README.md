# Market Watch

[![RSS](https://img.shields.io/badge/rss-subscribe-ff9900?logo=rss&logoColor=white)](https://abstraktre.com/market-watch/feed.xml)
[![Deploy to GitHub Pages](https://github.com/abstrakt-re/market-watch/actions/workflows/deploy.yml/badge.svg)](https://github.com/abstrakt-re/market-watch/actions/workflows/deploy.yml)

What’s worth watching today: a brief on tech, business and the economy.

**Live site:** https://abstraktre.com/market-watch/

**RSS:** https://abstraktre.com/market-watch/feed.xml

## What is Market Watch?

Market Watch is a daily research brief on technology, business and the economy. It distills news and tech community discussion into the few signals that matter most, each with a short explanation of why it matters and how it connects to recent events. Produced with AI-assisted research.

## Channels

One brief, published wherever you read:

| Channel | URL |
| --- | --- |
| Web | https://abstraktre.com/market-watch/ |
| Web (Simplified Chinese) | https://abstraktre.com/market-watch/zh/ |
| RSS | https://abstraktre.com/market-watch/feed.xml |
| Markdown (today) | https://abstraktre.com/market-watch/today.md |
| JSON (today) | https://abstraktre.com/market-watch/data/market-watch.json |
| JSON (today, Simplified Chinese) | https://abstraktre.com/market-watch/data/market-watch.zh.json |
| Email | [Sign up](https://abstraktre.com/market-watch/subscribe.html) |

The English and Chinese pages link to each other with `EN / 中文`. The Chinese brief is an AI translation of the English one, and falls back to the English brief when translation is not ready. RSS, markdown and email are English only.

Add the live site URL or `feed.xml` to a feed reader to subscribe. Each RSS item is one signal. To get the brief by email instead, use the **Newsletter** link at the top of the page.

Agents: start at [`llms.txt`](https://abstraktre.com/market-watch/llms.txt), then fetch markdown or RSS. They carry the same brief as the page, without the page layout. For past days, fetch the JSON below.

## Website
### Navigate past briefs

The arrows beside the date step to the previous and next brief, and clicking the date opens a calendar. Weekends and holidays have no brief. The [sitemap](https://abstraktre.com/market-watch/sitemap-index.xml) lists every page.

| Past brief | URL |
| --- | --- |
| Web | https://abstraktre.com/market-watch/YYYY-MM-DD/ |
| Web (Simplified Chinese) | https://abstraktre.com/market-watch/zh/YYYY-MM-DD/ |
| JSON | https://abstraktre.com/market-watch/data/briefs/YYYY-MM-DD.json |
| JSON (Simplified Chinese) | https://abstraktre.com/market-watch/data/briefs/YYYY-MM-DD.zh.json |


### Search

The **Search** link at the top of every page searches every past brief through title, explanation or tags, in English or Chinese. Results are newest first, and each opens its day's brief at that signal. **Show on calendar** marks the days with a match.

Each signal lists its tags: the companies, people, places and topics it is about. Clicking a tag lists all historical signals with that tag.

| Search | URL |
| --- | --- |
| Words | https://abstraktre.com/market-watch/search/?q=treasury+yields |
| A tag | https://abstraktre.com/market-watch/search/?tag=Nvidia |
| In Simplified Chinese | https://abstraktre.com/market-watch/zh/search/?q=英伟达 |
| Search index (JSON) | https://abstraktre.com/market-watch/search-index.json |

The search runs in the browser, so its links can be shared but the page's HTML holds no results. The search index holds every signal, newest first, with its date, rank, id, tags, and its title and explanation in English and, when translated, Chinese. Agents should fetch it and filter it themselves.

## Disclaimer

Market Watch is provided for informational purposes only. It is not financial, investment or legal advice, and its summaries are generated automatically and may contain errors.
