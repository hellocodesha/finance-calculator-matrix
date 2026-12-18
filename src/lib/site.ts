import type { Metadata } from "next";

export type AdSlotName = "banner" | "sidebar" | "in-content" | "bottom";

export type Calculator = {
  slug: string;
  name: string;
  href: string;
  category: string;
  blurb: string;
  description: string;
};

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "金融计算器矩阵",
  description:
    "房贷、个税、工资、复利、贷款对比和提前还贷计算器。每个工具独立成页，计算在浏览器本地完成，打开即可使用。",
  url: rawSiteUrl.replace(/\/$/, ""),
  locale: "zh_CN",
};

export const calculators: Calculator[] = [
  {
    slug: "fangdai",
    name: "房贷计算器",
    href: "/fangdai",
    category: "购房",
    blurb: "比较等额本息和等额本金，看清月供、总利息和还款总额。",
    description:
      "房贷计算器支持等额本息计算和等额本金。输入贷款总额、年限和年利率，即时查看月供、总利息、总还款额和还款计划，并可按 LPR 加点调整利率。计算在浏览器本地完成。",
  },
  {
    slug: "geshui",
    name: "个税计算器",
    href: "/geshui",
    category: "税务",
    blurb: "按综合所得税率表估算全年个税和税后收入，并对比年终奖两种计税方式。",
    description:
      "个税计算器根据月收入、五险一金和专项附加扣除，按综合所得税率表计算应缴个税和税后收入，并对比年终奖单独计税与并入综合所得。计算在浏览器本地完成。",
  },
  {
    slug: "salary",
    name: "工资计算器",
    href: "/salary",
    category: "收入",
    blurb: "在税前工资和税后工资之间换算，看清社保与个税各占多少。",
    description:
      "工资计算器用于税前税后互算，拆分个人社保、公积金和个人所得税，估算实际到手工资。计算过程不离开浏览器。",
  },
  {
    slug: "fuli",
    name: "复利计算器",
    href: "/fuli",
    category: "理财",
    blurb: "按年、月或日复利，看本金和每年追加滚出来的最终金额。",
    description:
      "复利计算器按年、月或日复利，根据本金、年利率、投资年限和每年追加金额，计算最终金额与总收益，并展示收益曲线。计算在浏览器本地完成。",
  },
  {
    slug: "loan-compare",
    name: "贷款对比计算器",
    href: "/loan-compare",
    category: "信贷",
    blurb: "把两笔贷款的利率、期限和月供放在一起，直接比差额。",
    description:
      "贷款对比计算器并列比较两套贷款方案的月供、总利息和还款总额，用来判断哪一笔贷款更省。",
  },
  {
    slug: "prepayment",
    name: "提前还贷计算器",
    href: "/prepayment",
    category: "信贷",
    blurb: "估算缩短年限或降低月供后，提前还款能省下多少利息。",
    description:
      "提前还贷计算器比较缩短期限和减少月供两种方式，估算提前还款后的剩余利息和可以节省的金额。",
  },
];

export function getCalculator(slug: string): Calculator {
  const tool = calculators.find((item) => item.slug === slug);
  if (!tool) {
    throw new Error(`Unknown calculator: ${slug}`);
  }
  return tool;
}

export function absoluteUrl(path = "/"): string {
  if (path === "/") return siteConfig.url;
  return `${siteConfig.url}${path}`;
}

export function toolMetadata(tool: Calculator): Metadata {
  return {
    title: tool.name,
    description: tool.description,
    alternates: { canonical: tool.href },
    keywords: [tool.name, tool.category, "金融计算器"],
    openGraph: {
      title: tool.name,
      description: tool.description,
      url: tool.href,
      locale: siteConfig.locale,
      type: "website",
      siteName: siteConfig.name,
    },
  };
}
