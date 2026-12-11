/**
 * fetch wrapper for authenticated API calls.
 *
 * Sends the session cookie with the request and throws on a non-2xx response,
 * so callers can rely on try/catch. Adapt this to however a project
 * authenticates (cookie session, bearer token, etc.).
 */
export async function fetchWithAuth<T = unknown>(
    input: string,
    init: RequestInit = {}
): Promise<T> {
    const response = await fetch(input, {
        ...init,
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...init.headers,
        },
    })

    if (!response.ok) {
        throw new Error(`Request to ${input} failed with ${response.status}`)
    }

    // 204 No Content and other empty bodies
    const text = await response.text()
    return (text ? JSON.parse(text) : undefined) as T
}
