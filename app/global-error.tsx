'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import StatusPage, {
    primaryActionClass,
    secondaryActionClass,
} from '@components/status-page'
import { geistMono, geistSans } from './fonts'
import './globals.css'

// Replaces the root layout when it fails, so it brings its own html, body, styles and fonts
export default function GlobalError({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    const digest =
        error instanceof globalThis.Error && 'digest' in error
            ? String(error.digest)
            : undefined

    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <title>Something went wrong</title>
                <StatusPage
                    label="Error"
                    title="Something went wrong"
                    description="An unexpected error stopped the site from loading. Try again, or go back to the homepage."
                    reference={digest}
                >
                    <button
                        type="button"
                        onClick={() => retry()}
                        className={`${primaryActionClass} cursor-pointer`}
                    >
                        Try again
                    </button>
                    <Link href="/" className={secondaryActionClass}>
                        Back to the homepage
                    </Link>
                </StatusPage>
            </body>
        </html>
    )
}
