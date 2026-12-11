import { Suspense } from 'react'
import Link from 'next/link'

// Example nested route (/page): replace or delete per project
export default function Page() {
    return (
        <Suspense fallback={<p>Loading page...</p>}>
            <div className="mx-auto flex min-h-screen max-w-container flex-col px-6 font-(family-name:--font-geist-sans) sm:px-10">
                <header className="flex items-center justify-between py-6">
                    <Link href="/" className="font-semibold">
                        Project name
                    </Link>
                </header>

                <main className="flex flex-1 animate-fade-in-up flex-col justify-center py-20">
                    <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance">
                        Example page
                    </h1>
                    <p className="mt-6 max-w-xl text-lg/relaxed text-foreground/65">
                        A nested route at{' '}
                        <code className="font-(family-name:--font-geist-mono) text-base">
                            /page
                        </code>
                        . Use it as a starting point for new pages.
                    </p>
                    <Link
                        href="/"
                        className="mt-10 w-fit rounded-full border border-foreground/12 px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground/12"
                    >
                        Back to home
                    </Link>
                </main>
            </div>
        </Suspense>
    )
}
