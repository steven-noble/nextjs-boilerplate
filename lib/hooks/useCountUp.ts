import { useState, useEffect } from 'react'

const useCountUp = (start: number, end: number, duration: number) => {
    const [count, setCount] = useState(start)

    useEffect(() => {
        let startTime: number | undefined
        const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = timestamp - startTime
            const currentCount = Math.min(
                start + (progress / duration) * (end - start),
                end
            )
            setCount(currentCount)
            if (progress < duration) {
                requestAnimationFrame(step)
            }
        }
        requestAnimationFrame(step)
    }, [start, end, duration])

    return count
}

export default useCountUp
