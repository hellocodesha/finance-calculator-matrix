# 金融计算器矩阵

中文金融计算器站点。首页是工具入口，每个计算器单独成页。计算逻辑放在客户端，服务器不接收输入的金额。

```bash
npm run dev
```

打开 http://localhost:3000 。

主站 https://finance-calculator-matrix.vercel.app/

GitHub Pages 镜像使用主站规范链接，避免同一工具出现两个收录地址。

生产环境通过 `NEXT_PUBLIC_SITE_URL` 配置主站，未设置时回退到上述主站。规范链接、Open Graph、JSON-LD、robots 和 sitemap 共用这个地址。

## 页面

- `/` 首页
- `/ditu` 站点地图
- `/yinsi` 隐私说明
- `/fangdai` 房贷计算器（`/mortgage` 会跳转到这里）
- `/geshui` 个税计算器（`/income-tax` 会跳转到这里）
- `/salary` 工资计算器
- `/fuli` 复利计算器（`/compound-interest` 会跳转到这里）
- `/loan-compare` 贷款对比计算器
- `/prepayment` 提前还贷计算器

广告用 Google AdSense。未设置发布商编号时不加载广告脚本。只有配置了相应单元编号的广告位才会显示，未配置时不占位。

```bash
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-xxxxxxxxxxxxxxxx
NEXT_PUBLIC_ADSENSE_SLOT_BANNER=
NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR=
NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT=
NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM=
```

`/ads.txt` 会根据发布商编号生成。AdSense 要核验网站根目录上的这个文件，请用 Vercel 域名申请，不要用 GitHub Pages 的子路径。隐私说明在 `/yinsi`。

## 检查

使用 Node.js 22.18 或更高版本，依次运行 `npm ci`、`npm run lint`、`npm run build` 和 `node --test tests/*.test.mjs`。用相同的生产环境变量构建和测试，可以额外检查 Google 验证与广告标记。
