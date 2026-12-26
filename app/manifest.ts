import type { MetadataRoute } from 'next'
import config from '@lib/config'

// Placeholder icons live in public/icons. Replace them with the client's icons, keeping the same file names.
const iconSizes = [36, 48, 60, 72, 76, 96, 120, 152, 180, 192, 512]

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: config.name,
        short_name: config.name,
        description: config.description,
        start_url: '/',
        display: 'standalone',
        theme_color: '#000000',
        background_color: '#FFFFFF',
        icons: iconSizes.map((size) => ({
            src: `/icons/icon${size}.png`,
            sizes: `${size}x${size}`,
            type: 'image/png',
        })),
    }
}
