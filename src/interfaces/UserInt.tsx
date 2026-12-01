// Types renvoyés par l'API (voir app/schemas/user.py côté back-end)

export interface User {
    id: number
    first_name: string
    last_name: string
    email: string
    created_at: string
}

export interface AuthToken {
    access_token: string
    token_type: string
    user: User
}

export interface RegisterPayload {
    first_name: string
    last_name: string
    email: string
    password: string
}

export interface LoginPayload {
    email: string
    password: string
}
