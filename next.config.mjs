/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === 'true'
const repoName = 'currency-converter-pwa'

const nextConfig = {
  output: 'export',
  basePath: isGithubPages ? `/${repoName}` : '',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
