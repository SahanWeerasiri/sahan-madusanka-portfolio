/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  env: {
    apiKey: process.env.apiKey || process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  },
}

export default nextConfig
