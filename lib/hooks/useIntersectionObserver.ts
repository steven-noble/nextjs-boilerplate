import { useEffect, useRef, useState, MutableRefObject } from 'react'

const useIntersectionObserver = (
    options: IntersectionObserverInit
): [MutableRefObject<HTMLDivElement | null>, boolean] => {
    const [isIntersecting, setIsIntersecting] = useState(false)
    const observerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsIntersecting(entry.isIntersecting)
        }, options)

        // Capture the element so cleanup unobserves the same node this effect observed
        const element = observerRef.current
        if (element) {
            observer.observe(element)
        }

        return () => observer.disconnect()
    }, [options])

    return [observerRef, isIntersecting]
}

export default useIntersectionObserver
