import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@my-app/shared'],
};

export default nextConfig;
