import { apiRequest } from './api'
import { saveSession } from './session'
import type { AuthToken, LoginPayload, RegisterPayload, User } from '../interfaces/UserInt'

export function register(payload: RegisterPayload): Promise<User> {
    return apiRequest<User>('/auth/register', {
        method: 'POST',
        body: JSON.stringify(payload),
    })
}

export async function login(payload: LoginPayload): Promise<User> {
    const data = await apiRequest<AuthToken>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
    })
    saveSession(data)
    return data.user
}

export function getMe(): Promise<User> {
    return apiRequest<User>('/auth/me')
}
