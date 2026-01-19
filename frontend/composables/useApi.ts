export const useApi = () => {
    const config = useRuntimeConfig()
    const baseURL = config.public.apiBaseUrl

    const handleRequest = async <T>(
        endpoint: string,
        options: RequestInit = {}
    ): Promise<{ data: T | null; error: string | null }> => {
        try {
            const response = await fetch(`${baseURL}${endpoint}`, {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
            })

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}))
                throw new Error(errorData.message || `HTTP Error: ${response.status}`)
            }

            const data = await response.json()
            return { data, error: null }
        } catch (err) {
            const error = err instanceof Error ? err.message : 'Une erreur est survenue'
            return { data: null, error }
        }
    }

    const get = <T>(endpoint: string) => handleRequest<T>(endpoint, { method: 'GET' })

    const post = <T>(endpoint: string, body: any) =>
        handleRequest<T>(endpoint, {
            method: 'POST',
            body: JSON.stringify(body),
        })

    const patch = <T>(endpoint: string, body: any) =>
        handleRequest<T>(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(body),
        })

    const del = <T>(endpoint: string) =>
        handleRequest<T>(endpoint, { method: 'DELETE' })

    return {
        get,
        post,
        patch,
        delete: del,
    }
}
