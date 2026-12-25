import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  basePath: isGitHubPages ? "/englishflow" : "",
  assetPrefix: isGitHubPages ? "/englishflow/" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
