import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { apolloClient } from '@/apollo/client'
import { 
  LOGIN_USER, 
  REGISTER_USER, 
  CURRENT_USER,
  type User,
  type LoginResponse,
  type RegisterResponse,
  type CurrentUserResponse
} from '@/graphql/auth'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('authToken'))
  const loading = ref(false)
  const error = ref<string | null>(null)
  const initialized = ref(false) // Track if we've attempted to load user

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin' || user.value?.role === 'super_admin')
  
  // Helper to check if we have a token but haven't loaded user yet
  const hasTokenButNoUser = computed(() => !!token.value && !user.value && !loading.value)

  // Actions
  const login = async (email: string, password: string) => {
    loading.value = true
    error.value = null
    
    try {
      const { data } = await apolloClient.mutate({
        mutation: LOGIN_USER,
        variables: { email, password }
      })
      
      if (data?.loginUser) {
        const { user: userData, token: authToken } = data.loginUser
        
        // Set user and token
        user.value = userData
        token.value = authToken
        initialized.value = true
        
        // Store token in localStorage
        localStorage.setItem('authToken', authToken)
        
        return { success: true, user: userData }
      } else {
        throw new Error('Login failed')
      }
    } catch (err) {
      console.error('Login error:', err)
      error.value = err instanceof Error ? err.message : 'Login failed'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const register = async (userData: {
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
    password: string
    birthdate: string
    gender: string
    sexualOrientation: string
    genderInterest: string
    bio: string
    country?: string
    state?: string
    city?: string
    school?: string
    photos: File[]
  }) => {
    loading.value = true
    error.value = null

    try {
      const { data } = await apolloClient.mutate({
        mutation: REGISTER_USER,
        variables: userData
      })
      
      if (data?.registerUser) {
        const { user: newUser } = data.registerUser
        
        // Registration successful, now login
        return await login(userData.email, userData.password)
      } else {
        throw new Error('Registration failed')
      }
    } catch (err) {
      console.error('Registration error:', err)
      error.value = err instanceof Error ? err.message : 'Registration failed'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const fetchCurrentUser = async () => {
    console.log('fetchCurrentUser called - token exists:', !!token.value) // Debug log
    
    if (!token.value) {
      console.log('No token found, marking as initialized') // Debug log
      initialized.value = true
      return
    }
    
    loading.value = true
    try {
      console.log('Making currentUser query...') // Debug log
      const { data } = await apolloClient.query({
        query: CURRENT_USER,
        fetchPolicy: 'network-only' // Always fetch fresh data
      })
      
      console.log('currentUser query response:', data) // Debug log
      
      if (data?.currentUser) {
        user.value = data.currentUser
        console.log('User set successfully:', data.currentUser.email) // Debug log
      } else {
        console.log('No currentUser in response, logging out') // Debug log
        // No user returned, token might be invalid
        logout()
      }
    } catch (err) {
      console.error('Fetch current user error:', err)
      // If token is invalid, clear it
      logout()
    } finally {
      loading.value = false
      initialized.value = true
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    error.value = null
    initialized.value = true
    localStorage.removeItem('authToken')
  }

  const clearError = () => {
    error.value = null
  }

  // Initialize user if token exists
  const initializeAuth = async () => {
    console.log('initializeAuth called - token:', !!token.value, 'initialized:', initialized.value) // Debug log
    if (token.value && !initialized.value) {
      await fetchCurrentUser()
    } else {
      initialized.value = true
    }
  }

  // Auto-initialize when store is created
  initializeAuth()

  return {
    // State
    user,
    token,
    loading,
    error,
    initialized,
    
    // Getters
    isAuthenticated,
    isAdmin,
    hasTokenButNoUser,
    
    // Actions
    login,
    register,
    fetchCurrentUser,
    logout,
    clearError,
    initializeAuth
  }
})