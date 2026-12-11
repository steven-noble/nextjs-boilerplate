import { useMemo } from 'react'

type Offsets = {
    x: number
    y: number
}

export function useOffsets(
    vWidth: number,
    vHeight: number,
    cWidth: number,
    cHeight: number
): Offsets {
    return useMemo(() => {
        if (!(vWidth && vHeight && cWidth && cHeight)) {
            return { x: 0, y: 0 }
        }

        return {
            x: vWidth > cWidth ? Math.round((vWidth - cWidth) / 2) : 0,
            y: vHeight > cHeight ? Math.round((vHeight - cHeight) / 2) : 0,
        }
    }, [vWidth, vHeight, cWidth, cHeight])
}
