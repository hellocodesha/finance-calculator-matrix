# 金融计算器矩阵

中文金融计算器站点。首页是工具入口，每个计算器单独成页。计算逻辑放在客户端，服务器不接收输入的金额。

```bash
npm run dev
```

打开 http://localhost:3000 。

线上地址：https://hellocodesha.github.io/finance-calculator-matrix/

上线前设置 `NEXT_PUBLIC_SITE_URL`，用于 canonical、Open Graph 和 sitemap 的绝对地址。

## 页面

- `/` 首页
- `/ditu` 站点地图
- `/fangdai` 房贷计算器（`/mortgage` 会跳转到这里）
- `/geshui` 个税计算器（`/income-tax` 会跳转到这里）
- `/salary` 工资计算器
- `/fuli` 复利计算器（`/compound-interest` 会跳转到这里）
- `/loan-compare` 贷款对比计算器
- `/prepayment` 提前还贷计算器

广告位组件是 `src/components/AdSlot.tsx`，用 `data-ad-slot` 标记顶部横幅、侧边栏、内容中和底部四个位置。
