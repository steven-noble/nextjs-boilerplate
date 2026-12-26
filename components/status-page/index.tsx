import Link from 'next/link'
import config from '@lib/config'

// Button styles shared with the placeholder homepage
export const primaryActionClass =
    'rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-80'
export const secondaryActionClass =
    'rounded-full border border-foreground/12 px-5 py-3 text-sm font-medium transition-colors hover:bg-foreground/12'

interface Props {
    /** Short label above the title, such as the status code */
    label: string
    title: string
    description: string
    /** Links or buttons shown below the description */
    children?: React.ReactNode
    /** Optional error reference to quote when reporting a problem */
    reference?: string
}

// Full-page message used by the 404 and error pages
export default function StatusPage({
    label,
    title,
    description,
    children,
    reference,
}: Props) {
    return (
        <div className="mx-auto flex min-h-screen max-w-container flex-col px-6 font-(family-name:--font-geist-sans) sm:px-10">
            <header className="py-6">
                <Link href="/" className="font-semibold">
                    {config.name}
                </Link>
            </header>

            <main className="flex flex-1 animate-fade-in-up flex-col justify-center py-20">
                <p className="font-(family-name:--font-geist-mono) text-sm text-foreground/65">
                    {label}
                </p>
                <h1 className="mt-4 max-w-2xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
                    {title}
                </h1>
                <p className="mt-6 max-w-xl text-lg/relaxed text-balance text-foreground/65">
                    {description}
                </p>
                {children && (
                    <div className="mt-10 flex flex-wrap gap-4">{children}</div>
                )}
                {reference && (
                    <p className="mt-10 font-(family-name:--font-geist-mono) text-xs text-foreground/65">
                        Reference: {reference}
                    </p>
                )}
            </main>
        </div>
    )
}
