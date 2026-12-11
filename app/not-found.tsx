import type { Metadata } from 'next'
import Link from 'next/link'
import StatusPage, { primaryActionClass } from '@components/status-page'

export const metadata: Metadata = {
    title: 'Page not found',
}

export default function NotFound() {
    return (
        <StatusPage
            label="404"
            title="Page not found"
            description="The page you’re looking for doesn’t exist or has moved."
        >
            <Link href="/" className={primaryActionClass}>
                Back to the homepage
            </Link>
        </StatusPage>
    )
}
