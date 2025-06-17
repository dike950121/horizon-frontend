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
};

export default nextConfig;
