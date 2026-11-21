/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/post-mortem', destination: '/#evolution', permanent: false },
      { source: '/examples', destination: '/', permanent: false },
    ]
  },
}
export default nextConfig
