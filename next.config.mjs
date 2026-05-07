/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    domains: ['i.pinimg.com'],
    unoptimized: true,
  },
}

export default nextConfig
