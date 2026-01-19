export const useTheme = () => {
    const theme = useState<'light' | 'dark'>('theme', () => 'light')

    const initTheme = () => {
        if (process.client) {
            const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

            theme.value = savedTheme || (prefersDark ? 'dark' : 'light')
            applyTheme(theme.value)
        }
    }

    const applyTheme = (newTheme: 'light' | 'dark') => {
        if (process.client) {
            if (newTheme === 'dark') {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
        }
    }

    const toggleTheme = () => {
        theme.value = theme.value === 'light' ? 'dark' : 'light'
        applyTheme(theme.value)
        if (process.client) {
            localStorage.setItem('theme', theme.value)
        }
    }

    const setTheme = (newTheme: 'light' | 'dark') => {
        theme.value = newTheme
        applyTheme(newTheme)
        if (process.client) {
            localStorage.setItem('theme', newTheme)
        }
    }

    return {
        theme: readonly(theme),
        toggleTheme,
        setTheme,
        initTheme,
    }
}
