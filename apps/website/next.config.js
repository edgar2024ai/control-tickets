/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    useTypeScriptCli: true,
  },
  images: {
    domains: ['www.instagram.com'],
  },
};

module.exports = nextConfig;
