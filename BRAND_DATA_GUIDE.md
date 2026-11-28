# 品牌数据维护指南（BRAND_DATA_GUIDE.md）

所有品牌信息统一由 `data/brands.json` 管理，禁止在页面组件中硬编码价格、优惠码或推广链接。

## 常见维护操作
- **修改价格 / 流量 / 优惠码**：直接编辑 `data/brands.json` 中对应品牌的 `priceCny`、`monthlyTrafficGb`、`pricePerGb`、`couponCode` 与 `updatedAt`，同步更新 `data/plans.json`。
- **更新实测数据**：完成独立实测后，将 `routeInfo`、`nodeInfo`、`aiUnlock`、`streamingUnlock`、`peakHourPerformance` 中的“待实测”替换为真实记录，并提高 `completeness` 百分比。
- **新增品牌**：在 `data/brands.json` 追加新对象（确保 `id`、`slug`、`rank` 唯一），并同步更新 `scripts/validate-data.ts` 中的品牌数量校验规则，即可自动同步到首页、排行榜、品牌档案和套餐中心。
