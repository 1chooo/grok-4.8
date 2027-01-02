# MISSION // GROK 4.8

Unofficial SpaceX-styled **missed-release & broken-promises tracker** for Grok 4.8. The 1.8T looped model never shipped under that name; it landed as **Grok 5** limited beta on Dec 31, 2026.

**Live:** https://1chooo.github.io/grok-4.8/

## What this is

A static receipt archive of verified public X posts about Grok 4.8 — first named **Sep 13, 2026** — with:

- Mobile-first landing with the landed-as-Grok-5 headline, frozen `T+` clock, current status, and floating receipt cards
- Compact below-the-fold dashboard: spec-drift strip, accountability, anomalies, a Grok Delay Benchmark bar chart frozen at 46 days with PNG share-card export, forecast vs. actual history from official release notes and @elonmusk posts, and a dense mission log
- Overview / History / Mission log tabs so receipts stay reachable without a long stacked feed
- Compact mission log with X-style post cards, a desktop filter rail, mobile sticky pills, and Show all receipts
- Language switcher (`EN` / `繁中` / `简中`)
- Local “Logged the wait 🫓” / “記下這段等待 🫓” counter

This is an **unofficial parody / meme site**. Not affiliated with SpaceX, SpaceXSI, or xAI.

## Stack

- Vite + React + TypeScript + Tailwind CSS v4
- GitHub Pages via GitHub Actions (base path `/grok-4.8/`)
- Data sources: [`data/promises.json`](./data/promises.json) and [`data/track-record.json`](./data/track-record.json)

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Contribute a receipt

1. Open a GitHub Issue with the **Submit new receipt** form  
   → https://github.com/1chooo/grok-4.8/issues/new?template=new-promise.yml
2. Or edit [`data/promises.json`](https://github.com/1chooo/grok-4.8/edit/main/data/promises.json) directly and open a PR.

**Rules:** only verified public X posts. Do not invent quotes, dates, or URLs.

## Deploy

Pushes to `main` build and deploy through [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

In the GitHub repo settings, set **Pages → Source** to **GitHub Actions**.

## License

MIT — for the site code. Quoted X posts remain the property of their authors.
