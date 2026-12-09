import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  experimental: {
    agentUpgrade: "security",
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
};

const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"] },
});

export default (phase: string) => withMDX({
  ...nextConfig,
  ...(phase === PHASE_DEVELOPMENT_SERVER
    ? { rewrites: async () => [{ source: "/stargazer/", destination: "/stargazer/index.html" }] }
    : { output: "export" }),
});
