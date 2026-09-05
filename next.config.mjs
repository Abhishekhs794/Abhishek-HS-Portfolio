/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: [
    '*.run.app',
    '*.asia-east1.run.app',
    'ais-dev-7nygm7qodsfe5k3gdhrf7q-252139603844.asia-east1.run.app',
    'ais-pre-7nygm7qodsfe5k3gdhrf7q-252139603844.asia-east1.run.app',
    'localhost:3000',
  ],
}

export default nextConfig

