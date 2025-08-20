/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Your other Next.js config options here
  // For example:
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
      {
        protocol: "https",
        hostname: "example.com",
      },
    ],
  },

  // ✅ Add this to reduce webpack warnings
  webpack: (config, { isServer }) => {
    // Ignore critical dependency warnings for Supabase
    config.ignoreWarnings = [
      /Critical dependency: the request of a dependency is an expression/,
    ];
    
    return config;
  },
};

export default nextConfig;
