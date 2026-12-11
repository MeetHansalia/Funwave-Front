const isDev = process.env.NODE_ENV === "development";

const locatorRule = {
  condition: { not: "foreign" },
  loaders: [
    {
      loader: "babel-loader",
      options: {
        plugins: [
          "@babel/plugin-syntax-jsx",
          ["@locator/babel-jsx/dist", { env: "development" }],
        ],
      },
    },
  ],
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      ...(isDev
        ? {
            "*.js": locatorRule,
            "*.jsx": locatorRule,
          }
        : {}),
    },
  },
};

export default nextConfig;
