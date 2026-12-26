import { renderHook, waitFor } from '@testing-library/react'
import config from '@lib/config'
import { useQuery } from './useQuery'

const fetchMock = vi.fn<typeof fetch>()
const json = (data: unknown, init?: ResponseInit) =>
    new Response(JSON.stringify(data), init)

beforeEach(() => {
    fetchMock.mockReset().mockImplementation(async () => json({ id: 1 }))
    vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

it('starts loading, then returns the data', async () => {
    const { result } = renderHook(() => useQuery('/users'))
    expect(result.current).toEqual({ loading: true, data: null, error: null })

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current).toEqual({
        loading: false,
        data: { id: 1 },
        error: null,
    })
})

it('requests the path from this site by default, using GET', async () => {
    const { result } = renderHook(() => useQuery('/api/hello'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(fetchMock).toHaveBeenCalledWith(
        '/api/hello',
        expect.objectContaining({ method: 'GET' })
    )
})

it('requests the path from the configured API', async () => {
    vi.spyOn(config, 'apiURL', 'get').mockReturnValue('https://api.test')
    const { result } = renderHook(() => useQuery('/users'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(fetchMock).toHaveBeenCalledWith(
        'https://api.test/users',
        expect.anything()
    )
})

it('sends an inline body as JSON, and only once', async () => {
    const { result, rerender } = renderHook(() =>
        useQuery('/users', 'POST', { name: 'Jane' })
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    rerender()
    // Give any repeat request time to start
    await new Promise((resolve) => setTimeout(resolve, 20))

    expect(fetchMock).toHaveBeenCalledOnce()
    expect(fetchMock).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ method: 'POST', body: '{"name":"Jane"}' })
    )
})

it('requests again when the body changes', async () => {
    const { result, rerender } = renderHook(
        ({ name }) => useQuery('/users', 'POST', { name }),
        { initialProps: { name: 'Jane' } }
    )
    await waitFor(() => expect(result.current.loading).toBe(false))
    rerender({ name: 'Bob' })
    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(fetchMock).toHaveBeenCalledTimes(2)
})

it('returns an error when the response is not ok', async () => {
    fetchMock.mockImplementation(async () =>
        json({}, { status: 404, statusText: 'Not Found' })
    )
    const { result } = renderHook(() => useQuery('/missing'))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.error).toBe('Error: 404 Not Found')
    expect(result.current.data).toBeNull()
})

it('returns an error when the request fails', async () => {
    fetchMock.mockRejectedValue(new Error('Network error'))
    const { result } = renderHook(() => useQuery('/users'))
    await waitFor(() => expect(result.current.error).toBe('Network error'))
})

it('clears an earlier error once a new request succeeds', async () => {
    fetchMock.mockRejectedValueOnce(new Error('Network error'))
    const { result, rerender } = renderHook(({ path }) => useQuery(path), {
        initialProps: { path: '/one' },
    })
    await waitFor(() => expect(result.current.error).toBe('Network error'))
    rerender({ path: '/two' })
    await waitFor(() => expect(result.current.data).toEqual({ id: 1 }))
    expect(result.current.error).toBeNull()
})

it('ignores a slow response for a path that is no longer wanted', async () => {
    let finishSlow: (response: Response) => void = () => {}
    fetchMock.mockImplementation((url) =>
        String(url).endsWith('/slow')
            ? new Promise((resolve) => (finishSlow = resolve))
            : Promise.resolve(json('fast'))
    )
    const { result, rerender } = renderHook(({ path }) => useQuery(path), {
        initialProps: { path: '/slow' },
    })
    rerender({ path: '/fast' })
    await waitFor(() => expect(result.current.data).toBe('fast'))

    finishSlow(json('slow'))
    await new Promise((resolve) => setTimeout(resolve, 20))
    expect(result.current.data).toBe('fast')
})

it('cancels the request when unmounted', () => {
    const { unmount } = renderHook(() => useQuery('/users'))
    const signal = fetchMock.mock.calls[0][1]?.signal
    unmount()
    expect(signal?.aborted).toBe(true)
})
