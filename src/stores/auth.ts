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
  const loading = ref(false)  // Always start as false
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin' || user.value?.role === 'super_admin')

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
    location: string
    school?: string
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
    if (!token.value) return
    
    loading.value = true
    try {
      const { data } = await apolloClient.query({
        query: CURRENT_USER
      })
      
      if (data?.currentUser) {
        user.value = data.currentUser
      }
    } catch (err) {
      console.error('Fetch current user error:', err)
      // If token is invalid, clear it
      logout()
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    token.value = null
    error.value = null
    localStorage.removeItem('authToken')
  }

  const clearError = () => {
    error.value = null
  }

  // Don't automatically fetch user on store initialization
  // This will be handled by the router guard when needed

  return {
    // State
    user,
    token,
    loading,
    error,
    
    // Getters
    isAuthenticated,
    isAdmin,
    
    // Actions
    login,
    register,
    fetchCurrentUser,
    logout,
    clearError
  }
})