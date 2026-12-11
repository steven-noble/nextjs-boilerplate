import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'
import config from '@lib/config'

// Social sharing image: logo and site name, a title and a subtitle.
// The text comes from lib/config; replace the logo mark per project.

const title = config.description
const subtitle = new URL(config.baseURL).host

// Image metadata
export const alt = `${config.name}: ${config.description}`
export const size = {
    width: 1200,
    height: 630,
}

export const contentType = 'image/png'

// Font: read once at module scope (paths are relative to the project root).
// ImageResponse needs static ttf/otf/woff fonts; variable fonts like GeistVF.woff crash it.
const interSemiBold = await readFile(
    join(process.cwd(), 'app/fonts/Inter-SemiBold.ttf')
)

// Image generation
export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '64px 72px',
                    background: '#0a0a0a',
                    color: '#ededed',
                    fontFamily: 'Inter',
                }}
            >
                {/* Logo: a placeholder mark with the site's initial, then the site name */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 56,
                            height: 56,
                            borderRadius: 14,
                            background: '#ededed',
                            color: '#0a0a0a',
                            fontSize: 32,
                        }}
                    >
                        {config.name.charAt(0).toUpperCase()}
                    </div>
                    <div style={{ fontSize: 32 }}>{config.name}</div>
                </div>

                {/* Title and subtitle */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        flexGrow: 1,
                        paddingBottom: 40,
                    }}
                >
                    <div
                        style={{
                            maxWidth: 900,
                            fontSize: 68,
                            lineHeight: 1.1,
                            letterSpacing: '-0.03em',
                        }}
                    >
                        {title}
                    </div>
                    <div
                        style={{
                            marginTop: 28,
                            letterSpacing: '0.02em',
                            fontSize: 28,
                            color: '#8f8f8f',
                        }}
                    >
                        {subtitle}
                    </div>
                </div>
            </div>
        ),
        // ImageResponse options
        {
            ...size,
            fonts: [
                {
                    name: 'Inter',
                    data: interSemiBold,
                    style: 'normal',
                    weight: 600,
                },
            ],
        }
    )
}
