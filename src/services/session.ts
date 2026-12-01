import type { AuthToken, User } from '../interfaces/UserInt'

const TOKEN_KEY = 'nextstep_token'
const USER_KEY = 'nextstep_user'

export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
}

export function getStoredUser(): User | null {
    const user = localStorage.getItem(USER_KEY)
    return user ? (JSON.parse(user) as User) : null
}

export function saveSession({ access_token, user }: AuthToken) {
    localStorage.setItem(TOKEN_KEY, access_token)
    localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function clearSession() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
}
