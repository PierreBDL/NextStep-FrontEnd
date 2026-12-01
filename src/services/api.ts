import { getToken } from './session'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export class ApiError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.status = status
    }
}

// FastAPI renvoie { detail: "message" } ou { detail: [{ loc, msg }, ...] } (erreurs 422)
function extractMessage(body: unknown): string {
    if (body && typeof body === 'object' && 'detail' in body) {
        const detail = (body as { detail: unknown }).detail
        if (typeof detail === 'string') return detail
        if (Array.isArray(detail)) return 'Certaines informations sont invalides'
    }
    return 'Une erreur est survenue, réessayez plus tard'
}

export async function apiRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = getToken()
    const headers = new Headers(options.headers)
    headers.set('Content-Type', 'application/json')
    if (token) headers.set('Authorization', `Bearer ${token}`)

    let response: Response
    try {
        response = await fetch(`${API_URL}${path}`, { ...options, headers })
    } catch {
        throw new ApiError(0, 'Impossible de joindre le serveur')
    }

    const body: unknown = await response.json().catch(() => null)
    if (!response.ok) {
        throw new ApiError(response.status, extractMessage(body))
    }
    return body as T
}
