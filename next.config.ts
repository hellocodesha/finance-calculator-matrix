import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "1";
const basePath = githubPages ? "/finance-calculator-matrix" : "";

const nextConfig: NextConfig = {
  ...(githubPages
    ? {
        output: "export",
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
        async redirects() {
          return [
            { source: "/mortgage", destination: "/fangdai", permanent: true },
            { source: "/income-tax", destination: "/geshui", permanent: true },
            {
              source: "/compound-interest",
              destination: "/fuli",
              permanent: true,
            },
          ];
        },
      }),
  turbopack: {
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
