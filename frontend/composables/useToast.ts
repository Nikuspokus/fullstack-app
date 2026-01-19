import type { ToastNotification } from '~/types/toast'

export const useToast = () => {
    const toasts = useState<ToastNotification[]>('toasts', () => [])

    const addToast = (
        type: ToastNotification['type'],
        message: string,
        duration: number = 3000
    ) => {
        const id = Math.random().toString(36).substring(7)
        const toast: ToastNotification = { id, type, message, duration }

        toasts.value = [...toasts.value, toast]

        if (duration > 0) {
            setTimeout(() => {
                removeToast(id)
            }, duration)
        }
    }

    const removeToast = (id: string) => {
        toasts.value = toasts.value.filter(toast => toast.id !== id)
    }

    const success = (message: string, duration?: number) => addToast('success', message, duration)
    const error = (message: string, duration?: number) => addToast('error', message, duration)
    const warning = (message: string, duration?: number) => addToast('warning', message, duration)
    const info = (message: string, duration?: number) => addToast('info', message, duration)

    return {
        toasts: readonly(toasts),
        success,
        error,
        warning,
        info,
        removeToast,
    }
}
