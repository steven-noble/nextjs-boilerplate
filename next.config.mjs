// Security headers sent with every response. Review them for each project:
// see "Security headers" in the README.
const securityHeaders = [
    // Only connect over HTTPS for the next 2 years. Browsers ignore this on http://localhost.
    {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000',
    },
    // Don't guess a file's type from its contents
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    // Only this site can show its pages in an iframe (protects against clickjacking)
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    // Send the full URL to this site, but only the domain to other sites
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    // Camera, microphone and location are allowed for this site (useUserMedia needs them)
    // but not for embedded iframes. Ad interest tracking is turned off.
    {
        key: 'Permissions-Policy',
        value: 'camera=(self), microphone=(self), geolocation=(self), browsing-topics=()',
    },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Don't advertise the framework in an X-Powered-By header
    poweredByHeader: false,
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }]
    },
}

export default nextConfig
