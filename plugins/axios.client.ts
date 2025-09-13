import axios from 'axios'

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  
  // Create axios instance
  const api = axios.create({
    baseURL: config.public.apiBase || '/api',
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    }
  })

  // Request interceptor
  api.interceptors.request.use(
    (config) => {
      // Add auth token if available
      const token = useCookie('auth-token')
      if (token.value) {
        config.headers.Authorization = `Bearer ${token.value}`
      }

      // Add language header
      const { locale } = useI18n()
      if (locale.value) {
        config.headers['Accept-Language'] = locale.value
      }

      // Log request in development
      if (process.dev) {
        console.log(`🚀 API Request: ${config.method?.toUpperCase()} ${config.url}`)
      }

      return config
    },
    (error) => {
      return Promise.reject(error)
    }
  )

  // Response interceptor
  api.interceptors.response.use(
    (response) => {
      // Log successful response in development
      if (process.dev) {
        console.log(`✅ API Response: ${response.status} ${response.config.url}`)
      }
      return response
    },
    (error) => {
      // Handle common errors
      if (error.response) {
        const status = error.response.status
        const message = error.response.data?.message || error.message

        // Log error in development
        if (process.dev) {
          console.error(`❌ API Error: ${status} ${error.config?.url}`, message)
        }

        // Handle specific status codes
        switch (status) {
          case 401:
            // Unauthorized - redirect to login
            if (process.client) {
              const router = useRouter()
              router.push('/login')
            }
            break
          case 403:
            // Forbidden
            console.warn('Access forbidden:', message)
            break
          case 404:
            // Not found
            console.warn('Resource not found:', message)
            break
          case 500:
            // Server error
            console.error('Server error:', message)
            break
        }
      } else if (error.request) {
        // Network error
        console.error('Network error:', error.message)
      }

      return Promise.reject(error)
    }
  )

  // Provide axios instance globally
  return {
    provide: {
      api
    }
  }
})