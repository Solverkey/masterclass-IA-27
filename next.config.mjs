import { withPayload } from "@payloadcms/next/withPayload";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "masterclass-ia-27\\.vercel\\.app" }],
        destination: "https://regalo.holasoyskai.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default withPayload(nextConfig);
