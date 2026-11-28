# 内容管理指南（CONTENT_GUIDE.md）

## 1. 内容目录结构
- `content/reviews/` — 品牌深度评测（路由自动映射到 `/reviews/<slug>/`）
- `content/airport-guides/` — 机场推荐相关长尾指南（`/articles/<slug>/`）
- `content/ladder-guides/` — 梯子推荐相关长尾指南（`/articles/<slug>/`）
- `content/clients/` — 客户端使用教程（`/articles/<slug>/`）
- `content/ai-tutorials/` — AI 工具教程（`/articles/<slug>/`）
- `content/troubleshooting/` — 网络故障排查（`/articles/<slug>/`）
- `content/knowledge/` — 网络知识百科（`/articles/<slug>/`）

## 2. 新增文章步骤
1. 在对应目录下新建 `.md` 文件，填写完整 Frontmatter（`title`, `description`, `slug`, `category`, `tags`, `pubDate`, `updatedDate`, `author`, `faq`）。
2. 运行 `npm run validate` 校验 Frontmatter 是否符合 Zod Schema 且无重复 slug。
3. 运行 `npm run build` 自动重新生成静态 HTML、`sitemap.xml`、`rss.xml`、`CONTENT_REGISTRY.json` 和 Pagefind 搜索索引。
