# 01: Say 2027 on the prices page in January

**What to build:** The prices page header says «Ціни актуальні станом на 2026 рік». The advocate decided on 2026-12-02 (answer 2а in `../answers.md`) to keep it until the new year and then change it to «2027 рік». The year comes from `PRICE_LIST.year` in `src/app/prices/data/price-list.ts`.

**Blocked by:** None. Do not start before 2027-01-01.

**Status:** ready-for-agent

- [ ] `PRICE_LIST.year` is `2027`.
- [ ] The `/prices/` entry in `public/sitemap.xml` has the `lastmod` of the change.
- [ ] `npm run build:ssg` and the three checks in CLAUDE.md pass.
- [ ] At ~390 px and ~1280 px the header badge reads «Ціни актуальні станом на 2027 рік».
