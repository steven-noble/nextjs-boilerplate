/// <reference types="vitest/globals" />
import '@testing-library/jest-dom/vitest'

/*
  jsdom has no IntersectionObserver. This stub records each observer so a test
  can simulate an element entering the viewport with `triggerIntersection`.
*/
class MockIntersectionObserver implements IntersectionObserver {
    static instances: MockIntersectionObserver[] = []

    readonly root = null
    readonly rootMargin = '0px'
    readonly scrollMargin = '0px'
    readonly thresholds = [0]
    private elements = new Set<Element>()

    constructor(private callback: IntersectionObserverCallback) {
        MockIntersectionObserver.instances.push(this)
    }

    observe(element: Element) {
        this.elements.add(element)
    }

    unobserve(element: Element) {
        this.elements.delete(element)
    }

    disconnect() {
        this.elements.clear()
    }

    takeRecords(): IntersectionObserverEntry[] {
        return []
    }

    trigger(isIntersecting: boolean) {
        const entries = [...this.elements].map(
            (target) =>
                ({ target, isIntersecting }) as IntersectionObserverEntry
        )
        if (entries.length) this.callback(entries, this)
    }
}

globalThis.IntersectionObserver = MockIntersectionObserver

/** Simulate every observed element entering (or leaving) the viewport. */
export const triggerIntersection = (isIntersecting = true) => {
    MockIntersectionObserver.instances.forEach((observer) =>
        observer.trigger(isIntersecting)
    )
}

afterEach(() => {
    MockIntersectionObserver.instances = []
})
