/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    serverExternalPackages: [
        'genius-lyrics',
    ],
    agentRules: false,
    experimental: {
        agentUpgrade: false
    }

}

module.exports = nextConfig
