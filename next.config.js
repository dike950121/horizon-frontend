/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "flagcdn.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "restcountries.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "jscvlbbvtwqfvwrbpivw.supabase.co",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
        ],
      },
    ];
  },
  // Add timeout configuration for external API calls
  async rewrites() {
    return [
      {
        source: "/api/external/:path*",
        destination: "/api/proxy/:path*",
      },
    ];
  },
};

export default nextConfig;
