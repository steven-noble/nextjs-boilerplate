import { useState } from 'react';

/**
 * Returns the value from before it last changed, or undefined on first render.
 *
 * Tracks changes in state during render rather than reading a ref,
 * which React 19 disallows during render.
 */
export const usePrevious = <T>(value: T): T | undefined => {
    const [current, setCurrent] = useState(value);
    const [previous, setPrevious] = useState<T | undefined>(undefined);

    if (!Object.is(value, current)) {
        setPrevious(current);
        setCurrent(value);
    }

    return previous;
}
