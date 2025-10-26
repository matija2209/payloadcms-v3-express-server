import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import type { Configuration as WebpackConfig } from "webpack";

const TURBOPACK_IGNORE_ALIAS = "private-next-empty-module";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    resolveAlias: {
      "pg-native": TURBOPACK_IGNORE_ALIAS,
      "cloudflare:sockets": TURBOPACK_IGNORE_ALIAS,
      prettier: TURBOPACK_IGNORE_ALIAS,
    },
  },

  images: {
    remotePatterns: [
      // Localhost for development
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "localhost",
        pathname: "/**",
      },
    ],
    // Minimal config for external images only
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920], // Keep current for external images
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 2678400, // 31 days
    dangerouslyAllowSVG: false,
  },

  webpack: (config: WebpackConfig, { webpack }) => {
    config.plugins = config.plugins || []; // Ensure plugins array exists
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /^pg-native$|^cloudflare:sockets$/,
      }),
      // Add this rule to ignore the prettier warning
      new webpack.IgnorePlugin({
        resourceRegExp: /prettier/,
        contextRegExp: /@payloadcms[\\/](db-postgres|drizzle)[\\/]dist/,
      }),
    );

    return config;
  },
};

// COMMENT: Added bundler analyzer https://nextjs.org/docs/app/guides/package-bundling
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});


export default withPayload(withBundleAnalyzer(nextConfig), {
  devBundleServerPackages: false,
});
