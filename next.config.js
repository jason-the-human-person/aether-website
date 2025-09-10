/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@aethernest/ui', '@aethernest/config', '@aethernest/auth'],
  experimental: {
    optimizePackageImports: ['@aethernest/ui']
  }
};

module.exports = nextConfig;
