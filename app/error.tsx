'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import StatusPage, {
    primaryActionClass,
    secondaryActionClass,
} from '@components/status-page'

export default function Error({
    error,
    retry,
}: {
    error: unknown
    retry: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    // Server errors carry a digest that matches the server logs
    const digest =
        error instanceof globalThis.Error && 'digest' in error
            ? String(error.digest)
            : undefined

    return (
        <StatusPage
            label="Error"
            title="Something went wrong"
            description="An unexpected error stopped this page from loading. Try again, or go back to the homepage."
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
    )
}
