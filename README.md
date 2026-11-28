# China in Numbers — National Statistics Atlas

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/zhengrixi/national-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/zhengrixi/national-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)


An original, static showcase of China's headline national statistics for 2024:
population, the economy, income and living standards, and the provincial
league table. Five linked pages, hand-drawn inline-SVG charts, and controls
that all work — a chart metric switcher, an age-structure year explorer, a
live indicator search, and a sortable province table with a detail panel.

Figures: National Bureau of Statistics of China, annual statistical releases
(2024 data, published 2025). Independent showcase, not an official site.

## Run it

```
node serve.ts            # serves app/ at http://localhost:8080
node serve.ts --port 9000
```

Any static file server pointed at `app/` works the same way; there is no
build step and the site makes no network requests.

## Structure

- `app/` — the site itself
  - `index.html` — overview: KPI cards and the GDP / population / births chart switcher
  - `population.html` — births, ageing explorer (2000 / 2010 / 2024), urban–rural split
  - `economy.html` — GDP by sector, a decade of GDP, searchable indicator table
  - `living.html` — incomes, prices, jobs, health and environment, with live search
  - `regions.html` — provincial GDP chart, detail panel, sortable table
  - `data.js` — every figure the site shows, in one file
  - `charts.js` — inline-SVG chart builders (line, bar, donut, horizontal bar)
  - `app.js` — navigation state and each page's controls
  - `style.css` — the shared stylesheet, phone layout included
- `main.ts` — copies `app/` and `screenshots/` to the output directory and
  writes `dossier.json` with the vendored library
- `serve.ts` — the local static server above
- `screenshots/` — four JPEG renders of the site (desktop and phone)
- `shots.json` — which view each screenshot was taken of
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=aapv5gb2&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
