# SEO 与 GEO 技术指南（SEO_GUIDE.md）

## 1. 自动化 SEO 资产
每次执行 `npm run build` 时，`scripts/generate-seo.ts` 会自动生成：
- `public/sitemap.xml`（构建后输出至 `out/sitemap.xml`）
- `public/robots.txt`（构建后输出至 `out/robots.txt`）
- `public/rss.xml`（构建后输出至 `out/rss.xml`）
- `CONTENT_REGISTRY.json` 与 `INTERNAL_LINK_MAP.json`

## 2. 搜索引擎提交地址
上线至 `https://tizihaoyong.online/` 后，请在 Google Search Console 与 Bing Webmaster Tools 提交：
- Sitemap：`https://tizihaoyong.online/sitemap.xml`
- Robots：`https://tizihaoyong.online/robots.txt`
- RSS：`https://tizihaoyong.online/rss.xml`

## 3. IndexNow 预留
如需启用 Bing IndexNow 自动推送，请在 Cloudflare Pages 环境变量中配置 `INDEXNOW_KEY`，并将对应的 `<key>.txt` 文件放入 `public/` 目录，切勿硬编码虚构密钥。
