import path from 'path';
import type { NextConfig } from 'next';
import type { Configuration } from 'webpack';
import type { WebpackConfigContext } from 'next/dist/server/config-shared';

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.resolve(__dirname),
  images: {
    domains: ['localhost'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizeCss: true,
    scrollRestoration: false,
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  webpack: (config: Configuration, context: WebpackConfigContext) => {
    if (config.resolve) {
      const srcPath = path.resolve(__dirname, 'src');
      config.resolve.alias = {
        ...config.resolve.alias,
        '@': srcPath,
      };
      config.resolve.extensions = [
        '.tsx',
        '.ts',
        '.jsx',
        '.js',
        '.json',
        ...(config.resolve.extensions || []),
      ];
      // Ensure proper module resolution
      if (!config.resolve.modules) {
        config.resolve.modules = ['node_modules'];
      }
      if (Array.isArray(config.resolve.modules)) {
        config.resolve.modules.push(srcPath);
      }
      // Ensure symlinks are resolved correctly
      config.resolve.symlinks = false;
    }
    return config;
  },
  // Fix for navigation issues
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, immutable, max-age=31536000',
          },
        ],
      },
    ];
  },
};

export default nextConfig;