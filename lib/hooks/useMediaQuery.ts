import { useCallback, useSyncExternalStore } from 'react';

/**
 * Custom hook to detect if a media query matches the current window size.
 *
 * @param query - A media query string to match against the window.
 * @returns {boolean} - A boolean indicating if the media query matches.
 */
export function useMediaQuery(query: string): boolean {
    const subscribe = useCallback(
        (onChange: () => void) => {
            const media = window.matchMedia(query);
            media.addEventListener('change', onChange);
            return () => media.removeEventListener('change', onChange);
        },
        [query]
    );

    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        // No window on the server: treat the query as not matching
        () => false
    );
}
