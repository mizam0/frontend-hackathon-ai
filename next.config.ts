import type { NextConfig } from "next";

const config: NextConfig = {
    experimental: {
        agentUpgrade: false,
    },
    agentRules: false,

    async rewrites() {
        const api = process.env.BACKEND_URL ?? "http://localhost:4000";
        return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
    },
};
export default config;
