// The site's public URL, used for metadataBase, the sitemap and robots.txt.
// Set SITE_URL per project; on Vercel the production domain is used if it isn't set.
const baseURL =
    process.env.SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000')

const config = {
    baseURL,
}

export default config
