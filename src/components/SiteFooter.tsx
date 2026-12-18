import Link from "next/link";
import { calculators } from "@/lib/site";

const categories = [...new Set(calculators.map((tool) => tool.category))];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,16rem)_1fr]">
        <div>
          <p className="text-base font-semibold text-ink">金融计算器矩阵</p>
          <p className="mt-2 text-sm leading-6 text-muted">
            房贷、个税、工资、复利和贷款试算。数字在浏览器里计算，不上传金额。
          </p>
          <p className="mt-3 flex gap-4 text-sm">
            <Link href="/ditu" className="text-ink hover:text-cinnabar">
              站点地图
            </Link>
            <Link href="/yinsi" className="text-ink hover:text-cinnabar">
              隐私说明
            </Link>
          </p>
        </div>
        <nav aria-label="页脚" className="grid gap-6 sm:grid-cols-3">
          {categories.map((category) => (
            <div key={category}>
              <h2 className="text-sm font-medium text-ink">{category}</h2>
              <ul className="mt-2 grid gap-1.5">
                {calculators
                  .filter((tool) => tool.category === category)
                  .map((tool) => (
                    <li key={tool.slug}>
                      <Link href={tool.href} className="text-sm text-muted hover:text-ink">
                        {tool.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs leading-5 text-muted sm:px-6">
          结果仅供参考，不构成贷款、税务或投资建议。签约、报税前请以银行、税务机关和合同约定为准。
        </p>
      </div>
    </footer>
  );
}
