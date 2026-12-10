'use client'

import useIntersectionObserver from '@lib/hooks/useIntersectionObserver'
import { useState } from 'react'

const FadeIntoView = ({ children }: { children?: React.ReactNode }) => {
    const [isVisible, setIsVisible] = useState(false)
    const [observerRef, isIntersecting] = useIntersectionObserver({
        root: null, // relative to the viewport
        rootMargin: '-20%',
        threshold: 0,
    })

    // Once it has faded in, stay visible. Adjusting state during render
    // avoids the extra render pass an effect would cause.
    if (isIntersecting && !isVisible) {
        setIsVisible(true)
    }

    return (
        <div
            ref={observerRef}
            className={`transition-all duration-[1000ms] transform ${
                isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
            }`}
        >
            {children}
        </div>
    )
}

export default FadeIntoView
