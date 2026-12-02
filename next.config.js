/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // This VM is slow; give static generation more time than the 60s default.
  staticPageGenerationTimeout: 180,
};

module.exports = nextConfig;
