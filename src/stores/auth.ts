import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useMutation, useQuery } from '@vue/apollo-composable'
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

  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin' || user.value?.role === 'super_admin')

  // Actions
  const login = async (email: string, password: string) => {
    loading.value = true
    error.value = null

    try {
      const { mutate } = useMutation<LoginResponse>(LOGIN_USER)
      const result = await mutate({ email, password })
      
      if (result?.data?.loginUser) {
        const { user: userData, token: authToken } = result.data.loginUser
        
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
    country?: string
    state?: string
    city?: string
    school?: string
  }) => {
    loading.value = true
    error.value = null

    try {
      const { mutate } = useMutation<RegisterResponse>(REGISTER_USER)
      const result = await mutate(userData)
      
      if (result?.data?.registerUser) {
        const { user: newUser, token: authToken } = result.data.registerUser
        
        // Set user and token
        user.value = newUser
        token.value = authToken
        
        // Store token in localStorage
        localStorage.setItem('authToken', authToken)
        
        return { success: true, user: newUser }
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
    
    try {
      const { result, loading: queryLoading } = useQuery<CurrentUserResponse>(CURRENT_USER)
      loading.value = queryLoading.value
      
      if (result.value?.currentUser) {
        user.value = result.value.currentUser
      }
    } catch (err) {
      console.error('Fetch current user error:', err)
      // If token is invalid, clear it
      logout()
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

  // Initialize: fetch current user if token exists
  if (token.value) {
    fetchCurrentUser()
  }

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