import type { NextConfig } from "next";

// 가짜 API 서버 주소. 진짜 서버가 생기면 API_BASE_URL 환경변수로 바꿔요.
const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:9090";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // 브라우저에서 /api/... 로 보낸 요청을 가짜 API 서버로 넘겨줘요.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_BASE_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
