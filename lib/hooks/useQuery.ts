import { useEffect, useState } from 'react'
import config from '@lib/config'

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

interface UseQueryResponse<T> {
    loading: boolean
    data: T | null
    error: string | null
}

interface Result<T> {
    request: string
    data: T | null
    error: string | null
}

export const useQuery = <T, B = undefined>(
    api: string,
    method: HttpMethod = 'GET',
    body?: B
): UseQueryResponse<T> => {
    const url = `${config.apiURL}${api}`
    // Compared as text, so an inline object doesn't count as a new body on every render
    const jsonBody = body === undefined ? undefined : JSON.stringify(body)
    const request = JSON.stringify([method, url, jsonBody])

    // Stored with the request it belongs to, so an old result is never shown for a new one
    const [result, setResult] = useState<Result<T> | null>(null)

    useEffect(() => {
        const controller = new AbortController()

        const fetchData = async () => {
            try {
                const response = await fetch(url, {
                    method,
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: jsonBody,
                    signal: controller.signal,
                })

                if (!response.ok) {
                    throw new Error(
                        `Error: ${response.status} ${response.statusText}`
                    )
                }

                const data: T = await response.json()
                if (controller.signal.aborted) return
                setResult({ request, data, error: null })
            } catch (err) {
                if (controller.signal.aborted) return
                setResult({
                    request,
                    data: null,
                    error:
                        err instanceof Error
                            ? err.message
                            : 'An unknown error occurred',
                })
            }
        }

        fetchData()

        // Cancel when the request changes or the component unmounts
        return () => controller.abort()
    }, [url, method, jsonBody, request])

    if (result?.request !== request) {
        return { loading: true, data: null, error: null }
    }
    return { loading: false, data: result.data, error: result.error }
}
