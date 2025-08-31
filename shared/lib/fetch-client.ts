export async function handleFetch<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
    const res = await fetch(input, init)

    if (res.status === 401) {
        // Token expired or unauthorized — redirect to login
        window.location.href = '/login?message=token_expired'
        return Promise.reject(new Error("Unauthorized"))
    }

    if (!res.ok) {
        const text = await res.text()
        console.error(text)
        throw new Error(text || "Request failed")
    }

    return await res.json()
}