/** @type {import('next').NextConfig} */
const nextConfig = {
  // Suppress webpack warnings for Supabase realtime-js
  webpack: (config, { isServer }) => {
    config.ignoreWarnings = [
      { module: /@supabase\/realtime-js/ },
      { message: /Critical dependency: the request of a dependency is an expression/ }
    ];
    
    // Optimize webpack cache for better performance
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              chunks: 'all',
            },
          },
        },
      };
      
      // Optimize webpack cache for better performance
      if (config.cache) {
        config.cache = {
          ...config.cache,
          type: 'filesystem',
        };
      }
    }
    
    // Fix Edge Runtime compatibility issues
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    
    return config;
  },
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
