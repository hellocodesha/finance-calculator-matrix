import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { test } from "node:test";

const origin = "https://finance-calculator-matrix.vercel.app";
const read = path => readFileSync(".next/server/app/" + path, "utf8");
const tools = ["fangdai","geshui","salary","fuli","loan-compare","prepayment"];
const paths = ["", ...tools, "ditu", "yinsi"];
const titles = new Set(), descriptions = new Set();
test("robots and sitemap", () => {
  assert.ok(read("robots.txt.body").includes("Sitemap: " + origin + "/sitemap.xml"));
  assert.deepEqual([...read("sitemap.xml.body").matchAll(/<loc>([^<]+)<\/loc>/g)].map(x => x[1]),
    paths.map(slug => origin + "/" + slug));
});
for (const slug of paths) test("Rendered metadata and content /" + slug, () => {
  const html = read((slug || "index") + ".html");
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && description);
  assert.ok(!titles.has(title) && !descriptions.has(description));
  titles.add(title);
  descriptions.add(description);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1);
  for (const re of [/<link rel="canonical" href="([^"]+)"/, /property="og:url" content="([^"]+)"/]) {
    assert.equal(new URL(html.match(re)[1]).href, origin + "/" + slug);
  }
  assert.doesNotMatch(html, /localhost:3000|表单和结果会放在这里|广告位：|noindex/);
  if (process.env.NEXT_PUBLIC_ADSENSE_CLIENT) {
    assert.ok(html.includes('name="google-adsense-account" content="' + process.env.NEXT_PUBLIC_ADSENSE_CLIENT + '"'));
    assert.ok(read("ads.txt.body").includes(process.env.NEXT_PUBLIC_ADSENSE_CLIENT.slice(3)));
  }
  if (process.env.VERCEL_ENV === "production") assert.ok(html.includes('name="google-site-verification"'));
  if (tools.includes(slug) || !slug) {
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])["@graph"];
    if (!slug) assert.equal(graph.find(n => n["@type"] === "CollectionPage").mainEntity.itemListElement.length, 6);
    else {
      assert.ok(html.includes("<input") && html.includes('id="worked-example"'));
      assert.equal(graph.find(n => n["@type"] === "WebApplication").url, origin + "/" + slug);
      assert.equal(graph.find(n => n["@type"] === "BreadcrumbList").itemListElement[1].item, origin + "/" + slug);
    }
  }
  for (const target of tools) assert.ok(html.includes('href="/' + target + '"'));
});
