import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Placeholder service (keeping for compatibility)
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      // Avatars
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        pathname: '/**',
      },
      // GitHub assets
      {
        protocol: 'https',
        hostname: 'arxiv.org',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'github.githubassets.com',
        pathname: '/**',
      },
      // YouTube thumbnails
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
      // GitHub OpenGraph images
      {
        protocol: 'https',
        hostname: 'opengraph.githubassets.com',
        pathname: '/**',
      },
      // GitHub raw content (for repo banners)
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'github.com',
        pathname: '/**',
      },
      // DeepLearning.AI course images
      {
        protocol: 'https',
        hostname: 'home-wordpress.deeplearning.ai',
        pathname: '/**',
      },
      // TechCrunch article images
      {
        protocol: 'https',
        hostname: 'techcrunch.com',
        pathname: '/**',
      },
      // Fortune article images
      {
        protocol: 'https',
        hostname: 'fortune.com',
        pathname: '/**',
      },
      // DataCamp assets
      {
        protocol: 'https',
        hostname: 'www.datacamp.com',
        pathname: '/**',
      },
      // MIT Technology Review
      {
        protocol: 'https',
        hostname: 'wp.technologyreview.com',
        pathname: '/**',
      },
      // GitHub avatars (for org logos)
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
