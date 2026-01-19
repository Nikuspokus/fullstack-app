import { defineStore } from 'pinia'
import type { User, CreateUserDto, UpdateUserDto } from '~/types/user'

export const useUsersStore = defineStore('users', () => {
    const api = useApi()
    const toast = useToast()

    // State
    const users = ref<User[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)

    // Getters
    const getUserById = computed(() => {
        return (id: string) => users.value.find(user => user.id === id)
    })

    // Actions
    const fetchUsers = async () => {
        loading.value = true
        error.value = null

        const result = await api.get<User[]>('/users')

        if (result.error) {
            error.value = result.error
            toast.error(`Erreur lors du chargement: ${result.error}`)
        } else if (result.data) {
            users.value = result.data
        }

        loading.value = false
    }

    const fetchUserById = async (id: string) => {
        loading.value = true
        error.value = null

        const result = await api.get<User>(`/users/${id}`)

        if (result.error) {
            error.value = result.error
            toast.error(`Erreur: ${result.error}`)
            return null
        }

        loading.value = false
        return result.data
    }

    const createUser = async (userData: CreateUserDto) => {
        loading.value = true
        error.value = null

        const result = await api.post<User>('/users', userData)

        if (result.error) {
            error.value = result.error
            toast.error(`Erreur lors de la création: ${result.error}`)
            loading.value = false
            return false
        }

        if (result.data) {
            users.value = [...users.value, result.data]
            toast.success('Utilisateur créé avec succès !')
        }

        loading.value = false
        return true
    }

    const updateUser = async (id: string, userData: UpdateUserDto) => {
        loading.value = true
        error.value = null

        const result = await api.patch<User>(`/users/${id}`, userData)

        if (result.error) {
            error.value = result.error
            toast.error(`Erreur lors de la modification: ${result.error}`)
            loading.value = false
            return false
        }

        if (result.data) {
            const index = users.value.findIndex(u => u.id === id)
            if (index !== -1) {
                users.value[index] = result.data
            }
            toast.success('Utilisateur modifié avec succès !')
        }

        loading.value = false
        return true
    }

    const deleteUser = async (id: string) => {
        loading.value = true
        error.value = null

        const result = await api.delete(`/users/${id}`)

        if (result.error) {
            error.value = result.error
            toast.error(`Erreur lors de la suppression: ${result.error}`)
            loading.value = false
            return false
        }

        users.value = users.value.filter(u => u.id !== id)
        toast.success('Utilisateur supprimé avec succès !')
        loading.value = false
        return true
    }

    return {
        // State
        users: readonly(users),
        loading: readonly(loading),
        error: readonly(error),

        // Getters
        getUserById,

        // Actions
        fetchUsers,
        fetchUserById,
        createUser,
        updateUser,
        deleteUser,
    }
})
