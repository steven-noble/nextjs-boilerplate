import type { Metadata, Viewport } from 'next'
import config from '@lib/config'
import { geistMono, geistSans } from './fonts'
import './globals.css'

export const metadata: Metadata = {
    metadataBase: new URL(config.baseURL),
    title: config.name,
    description: config.description,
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
