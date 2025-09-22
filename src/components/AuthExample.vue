<template>
  <div class="auth-example">
    <div class="card">
      <div class="card-header">
        <h2 class="card-title">Authentication Example</h2>
      </div>
      
      <!-- Authentication Status -->
      <div class="auth-status" :class="{ authenticated: authStore.isAuthenticated }">
        <div class="status-indicator">
          {{ authStore.isAuthenticated ? '🟢 Authenticated' : '🔴 Not Authenticated' }}
        </div>
        
        <div v-if="authStore.user" class="user-info">
          <p><strong>Welcome:</strong> {{ authStore.user.firstName }} {{ authStore.user.lastName }}</p>
          <p><strong>Email:</strong> {{ authStore.user.email }}</p>
          <p><strong>Role:</strong> {{ authStore.user.role }}</p>
          <p v-if="authStore.isAdmin"><strong>Admin Access:</strong> ✅ Yes</p>
        </div>
      </div>
      
      <!-- Login Form (if not authenticated) -->
      <div v-if="!authStore.isAuthenticated" class="login-section">
        <h3>Test Login</h3>
        <form @submit.prevent="handleLogin" class="space-y-4">
          <div class="form-group">
            <label class="form-label">Email</label>
            <input 
              v-model="loginForm.email" 
              type="email" 
              class="form-input" 
              placeholder="Enter your email"
              required
            />
          </div>
          
          <div class="form-group">
            <label class="form-label">Password</label>
            <input 
              v-model="loginForm.password" 
              type="password" 
              class="form-input" 
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button 
            type="submit" 
            :disabled="authStore.loading"
            class="btn btn-primary w-full"
          >
            {{ authStore.loading ? 'Signing In...' : 'Sign In' }}
          </button>
        </form>
        
        <!-- Demo Credentials -->
        <div class="demo-info">
          <p><strong>Demo Credentials:</strong></p>
          <p>Email: demo@example.com</p>
          <p>Password: password123</p>
          <small>Note: These will only work when connected to the backend</small>
        </div>
      </div>
      
      <!-- User Actions (if authenticated) -->
      <div v-else class="user-actions">
        <button @click="authStore.logout" class="btn btn-secondary">
          Sign Out
        </button>
        
        <button @click="refreshUser" class="btn btn-primary">
          Refresh User Data
        </button>
      </div>
      
      <!-- Error Display -->
      <div v-if="authStore.error" class="error-message">
        <p>{{ authStore.error }}</p>
        <button @click="authStore.clearError" class="btn btn-secondary">
          Clear Error
        </button>
      </div>
      
      <!-- Loading Indicator -->
      <div v-if="authStore.loading" class="loading-section">
        <div class="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const loginForm = ref({
  email: '',
  password: ''
})

const handleLogin = async () => {
  const result = await authStore.login(loginForm.value.email, loginForm.value.password)
  
  if (result.success) {
    console.log('Login successful:', result.user)
    // Reset form
    loginForm.value.email = ''
    loginForm.value.password = ''
  } else {
    console.error('Login failed:', result.error)
  }
}

const refreshUser = () => {
  authStore.fetchCurrentUser()
}
</script>

<style scoped>
.auth-example {
  max-width: 500px;
  margin: 2rem auto;
}

.auth-status {
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
  background-color: #fee2e2;
  border: 1px solid #fecaca;
}

.auth-status.authenticated {
  background-color: #dcfce7;
  border-color: #bbf7d0;
}

.status-indicator {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.user-info p {
  margin: 0.25rem 0;
  color: #374151;
}

.login-section {
  margin-bottom: 1.5rem;
}

.login-section h3 {
  margin-bottom: 1rem;
  color: #374151;
}

.user-actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.w-full {
  width: 100%;
}

.demo-info {
  margin-top: 1rem;
  padding: 1rem;
  background-color: #f3f4f6;
  border-radius: 0.5rem;
  border-left: 4px solid #6b7280;
}

.demo-info p {
  margin: 0.25rem 0;
  font-size: 0.9rem;
}

.demo-info small {
  color: #6b7280;
  font-style: italic;
}

.loading-section {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background-color: #f9fafb;
  border-radius: 0.5rem;
}

@media (max-width: 640px) {
  .user-actions {
    flex-direction: column;
  }
  
  .auth-example {
    margin: 1rem;
  }
}
</style>