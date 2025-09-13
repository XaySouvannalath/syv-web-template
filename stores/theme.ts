import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', () => {
  // State
  const isDark = ref(false)
  const theme = computed(() => isDark.value ? 'dark' : 'light')

  // Actions
  const toggleTheme = () => {
    isDark.value = !isDark.value
    updateDocumentTheme()
    saveThemeToStorage()
  }

  const setTheme = (newTheme: 'light' | 'dark') => {
    isDark.value = newTheme === 'dark'
    updateDocumentTheme()
    saveThemeToStorage()
  }

  const initTheme = () => {
    // Check for saved theme preference or default to system preference
    if (process.client) {
      const savedTheme = localStorage.getItem('theme')
      if (savedTheme) {
        isDark.value = savedTheme === 'dark'
      } else {
        // Use system preference
        isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
      }
      updateDocumentTheme()

      // Listen for system theme changes
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
          isDark.value = e.matches
          updateDocumentTheme()
        }
      })
    }
  }

  const updateDocumentTheme = () => {
    if (process.client) {
      const html = document.documentElement
      if (isDark.value) {
        html.classList.add('dark')
        html.classList.remove('light')
      } else {
        html.classList.add('light')
        html.classList.remove('dark')
      }
    }
  }

  const saveThemeToStorage = () => {
    if (process.client) {
      localStorage.setItem('theme', theme.value)
    }
  }

  return {
    // State
    isDark: readonly(isDark),
    theme: readonly(theme),
    
    // Actions
    toggleTheme,
    setTheme,
    initTheme
  }
})