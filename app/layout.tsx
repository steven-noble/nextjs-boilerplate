import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import config from '@lib/config'
import './globals.css'

const geistSans = localFont({
    src: './fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900',
})
const geistMono = localFont({
    src: './fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900',
})

export const metadata: Metadata = {
    metadataBase: new URL(config.baseURL),
    title: 'Project name',
    description: 'A short sentence about what this site is for.',
}

// export const metadata: Metadata = {
//     metadataBase: new URL(config.baseURL),
//     title: {
//         template: '%s | ',
//         default: '',
//     },
//     description: '',
//     openGraph: {
//         title: '',
//         description: '',
//         url: '',
//         siteName: '',
//         locale: '',
//         type: '',
//     },
//     twitter: {
//         card: '',
//         title: '',
//         description: '',
//         siteId: '',
//         creator: '',
//         creatorId: '',
//     },
//     alternates: {
//         canonical: '',
//     },
// }

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    )
}
