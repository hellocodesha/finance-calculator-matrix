import type { Metadata } from "next";

export type AdSlotName = "banner" | "sidebar" | "in-content" | "bottom";
export type Calculator = {
  slug: string;
  name: string;
  title: string;
  href: string;
  category: string;
  blurb: string;
  description: string;
};

// The Pages mirror must point to the same primary pages as the production site.
const productionUrl = "https://finance-calculator-matrix.vercel.app";
const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
const useConfigured = configured && /^https:\/\//.test(configured) &&
  !/^https:\/\/(localhost|127\.0\.0\.1|hellocodesha\.github\.io)([:/]|$)/i.test(configured);

export const siteConfig = {
  name: "金融计算器矩阵",
  title: "在线金融计算器｜房贷月供、税后工资、个税与复利",
  description: "免费在线计算房贷月供、提前还贷能省的利息、税后到手工资和复利终值。可比较两笔贷款和年终奖计税方式，附计算步骤与实例，无需注册。",
  url: useConfigured ? configured : productionUrl,
  locale: "zh_CN",
};

export const calculators: Calculator[] = [
  {
    slug: "fangdai", name: "房贷计算器", category: "购房", href: "/fangdai",
    title: "房贷计算器｜等额本息与等额本金月供、利息和还款明细",
    blurb: "比较等额本息和等额本金，查看每月要还多少本金和利息。",
    description: "输入贷款金额、年限和执行年利率，或按 LPR 加减基点，比较等额本息和等额本金的月供、总利息与逐月还款计划。",
  },
  {
    slug: "geshui", name: "个税计算器", category: "税务", href: "/geshui",
    title: "个人所得税计算器｜工资个税与年终奖两种计税方式对比",
    blurb: "查每月预扣税额，比较年终奖单独计税与并入综合所得。",
    description: "按中国内地居民工资薪金估算全年个人所得税和每月预扣税额。填写五险一金、专项附加扣除与年终奖，比较两种计税方式的全年税额。",
  },
  {
    slug: "salary", name: "工资计算器", category: "收入", href: "/salary",
    title: "税后工资计算器｜税前税后互算与五险一金明细",
    blurb: "算平均每月到手工资，或按目标到手金额反推税前月薪。",
    description: "填写个人社保、公积金和专项附加扣除，估算全年税后收入及平均每月到手工资。也可以从期望的月均到手金额反推税前工资。",
  },
  {
    slug: "fuli", name: "复利计算器", category: "理财", href: "/fuli",
    title: "复利计算器｜按年、月、日计息与每年追加投资",
    blurb: "看本金和每年追加的资金如何增长，区分累计投入与收益。",
    description: "按年、月或日复利计算期末金额和总收益。可设置初始本金、年利率、持有年限及每年年末追加金额，查看逐年余额曲线。",
  },
  {
    slug: "loan-compare", name: "贷款对比计算器", category: "信贷", href: "/loan-compare",
    title: "贷款对比计算器｜比较两笔贷款的月供和总利息",
    blurb: "同样借一笔钱，换个利率、期限或还款方式能差多少？",
    description: "同一贷款金额下，分别设置两套方案的年利率、期限和还款方式，并排查看首月月供、末月还款、总利息与本息合计。",
  },
  {
    slug: "prepayment", name: "提前还贷计算器", category: "信贷", href: "/prepayment",
    title: "提前还贷计算器｜缩短年限和减少月供各省多少利息",
    blurb: "输入剩余本金和期数，对比缩短期限和降低月供两种方案。",
    description: "按等额本息房贷估算提前还款后的月供、剩余期数和节省的利息。可比较缩短期限、降低月供两种方式，也可试算全部结清。",
  },
];

export function getCalculator(slug: string): Calculator {
  const tool = calculators.find((item) => item.slug === slug);
  if (!tool) throw new Error("Unknown calculator: " + slug);
  return tool;
}

export function absoluteUrl(path = "/"): string {
  return siteConfig.url + path;
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, locale: siteConfig.locale, type: "website", siteName: siteConfig.name },
    twitter: { card: "summary", title, description },
  };
}

export function toolMetadata(tool: Calculator): Metadata {
  return pageMetadata(tool.href, tool.title, tool.description);
}
