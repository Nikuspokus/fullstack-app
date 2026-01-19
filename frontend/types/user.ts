export interface User {
    id: string
    name: string
    email: string
    age?: number
    role: 'ADMIN' | 'USER'
    createdAt?: string
    updatedAt?: string
}

export interface CreateUserDto {
    name: string
    email: string
    age?: number
    role: 'ADMIN' | 'USER'
}

export interface UpdateUserDto {
    name?: string
    email?: string
    age?: number
    role?: 'ADMIN' | 'USER'
}

export interface ApiResponse<T> {
    data?: T
    error?: string
    message?: string
}
