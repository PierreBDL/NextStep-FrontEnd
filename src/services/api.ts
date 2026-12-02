import { getToken } from './session'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

// status 0 = the server could not be reached
export class ApiError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.status = status
    }
}

// FastAPI returns { detail: "message" } or { detail: [{ loc, msg }, ...] } (422 errors)
function extractDetail(body: unknown): string {
    if (body && typeof body === 'object' && 'detail' in body) {
        const detail = (body as { detail: unknown }).detail
        if (typeof detail === 'string') return detail
        if (Array.isArray(detail)) return 'Validation error'
    }
    return 'Unknown error'
}

const DEFAULT_MESSAGES: Record<number, string> = {
    0: 'Impossible de joindre le serveur',
    422: 'Certaines informations sont invalides',
}

// User-facing (French) message for an error, with per-page messages by HTTP status
export function getErrorMessage(err: unknown, messages: Record<number, string> = {}): string {
    if (err instanceof ApiError) {
        const message = messages[err.status] ?? DEFAULT_MESSAGES[err.status]
        if (message) return message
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
        throw new ApiError(0, 'Network error')
    }

    const body: unknown = await response.json().catch(() => null)
    if (!response.ok) {
        throw new ApiError(response.status, extractDetail(body))
    }
    return body as T
}
