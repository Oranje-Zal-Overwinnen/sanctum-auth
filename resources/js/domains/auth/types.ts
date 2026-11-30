export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface MeResult {
    ok: boolean;
    status: number | string;
    at: string;
    body: string;
}
