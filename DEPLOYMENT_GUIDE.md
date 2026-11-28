# Cloudflare Pages 与 GitHub 部署指南（DEPLOYMENT_GUIDE.md）

## 1. Cloudflare Pages 构建配置
- **Framework preset**：Next.js (Static HTML Export)
- **Build command**：`npm run build`
- **Build output directory**：`out`
- **Node.js version**：20+（推荐 22 或 24）

## 2. 静态导出特性确认
- `next.config.ts` 已启用 `output: 'export'`、`trailingSlash: true`、`images: { unoptimized: true }`。
- 全站所有动态路由（`/brands/[slug]/`、`/reviews/[slug]/`、`/articles/[slug]/`）均提供完整 `generateStaticParams()`。
- 站内全文搜索由 Pagefind 在构建后直接输出至 `out/pagefind/`，零服务端依赖。

## 3. GitHub 仓库初始化与推送
当前工作区尚未配置远程仓库。请在 GitHub 创建对应独立仓库（例如 `tizihaoyong-online`）后执行：
```bash
git init
git add .
git commit -m "feat: initial TIZI HAOYONG Chrome Noir platform"
git branch -M main
git remote add origin <你的独立仓库URL>
git push -u origin main
```
然后在 Cloudflare Pages 后台关联该仓库并绑定自定义域名 `tizihaoyong.online`。
