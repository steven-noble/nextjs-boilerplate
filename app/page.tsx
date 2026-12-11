import Link from 'next/link'

// Placeholder homepage: replace the copy and links for each client
export default function Home() {
    return (
        <div className="mx-auto flex min-h-screen max-w-container flex-col px-6 font-(family-name:--font-geist-sans) sm:px-10">
            <header className="flex items-center justify-between py-6">
                <span className="font-semibold">Project name</span>
                <Link
                    href="#"
                    className="text-sm text-foreground/65 transition-colors hover:text-foreground"
                >
                    Contact
                </Link>
            </header>

            <main className="flex flex-1 animate-fade-in-up flex-col justify-center py-20">
                <p className="font-(family-name:--font-geist-mono) text-sm text-foreground/65">
                    Coming soon
                </p>
                <h1 className="mt-4 max-w-2xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
                    Project name
                </h1>
                <p className="mt-6 max-w-xl text-lg/relaxed text-balance text-foreground/65">
                    A short sentence about what this site is for. Replace
                    this with the client&apos;s own introduction.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                    <Link
                        href="#"
                        className="rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80"
                    >
                        Primary action
                    </Link>
                    <Link
                        href="#"
                        className="rounded-full border border-foreground/12 px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground/12"
                    >
                        Secondary action
                    </Link>
                </div>
            </main>

            <footer className="flex flex-wrap justify-between gap-2 border-t border-foreground/12 py-6 text-sm text-foreground/65">
                <span>© {new Date().getFullYear()} Project name</span>
                <span>Built on the NextJS Boilerplate</span>
            </footer>
        </div>
    )
}
