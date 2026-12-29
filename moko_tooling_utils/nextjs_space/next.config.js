const path = require('path');

/** @type {import('next').NextConfig} */
const basePath=process.env.NEXT_PUBLIC_BASE_PATH || '';
if(basePath && !/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/i.test(basePath))throw Error('Invalid base path');
const nextConfig = {
  basePath,
  trailingSlash: true,
  distDir: process.env.NEXT_DIST_DIR || '.next',
  output: process.env.NEXT_OUTPUT_MODE,
  experimental: {
    outputFileTracingRoot: path.join(__dirname, '../'),
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: { unoptimized: true },
};

module.exports = nextConfig;
