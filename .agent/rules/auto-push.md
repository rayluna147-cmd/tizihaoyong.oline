# Auto Push & Content Standards Rule

1. **Article Word Count**: Every newly published SEO article or review in this repository MUST be around **5,000 Chinese characters** (at least 4,500+ effective Chinese characters) with structured headings, practical checklists, tables, internal links, and FAQs, without fabricating speedtest data or fake ratings.
2. **Auto Build & Verify**: After completing any code or content changes, run `npm run build` and `npm run verify`.
3. **Auto Commit & Push**: Automatically stage (`git add .`), commit (`git commit -m "..."`), and push directly to `origin main` (`https://github.com/rayluna147-cmd/tizihaoyong.oline.git`) without asking the user to manually push or remind you.
4. **Auto IndexNow**: After pushing, run `npm run indexnow` to notify Bing IndexNow for fast indexing.
