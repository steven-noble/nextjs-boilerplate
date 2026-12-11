import { ImageResponse } from 'next/og'
import { join } from 'node:path'
import { readFile } from 'node:fs/promises'

// Image metadata
export const alt = 'Image Alt'
export const size = {
    width: 1200,
    height: 630,
}

export const contentType = 'image/png'

// Font: read once at module scope (paths are relative to the project root)
const interSemiBold = await readFile(
    join(process.cwd(), 'app/fonts/Inter-SemiBold.ttf')
)

// Image generation
export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    fontSize: 96,
                    color: 'white',
                    background: '#0a0a0a',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    padding: 26,
                }}
            >
                OpenGraph Image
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
                    weight: 400,
                },
            ],
        }
    )
}
