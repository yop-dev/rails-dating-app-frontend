// Test file to verify all imports work correctly
import { createPinia } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { LOGIN_USER } from '@/graphql/auth'

// This file should compile without errors if everything is set up correctly
console.log('All imports working correctly')
console.log({ createPinia, useAuthStore, LOGIN_USER })

export const testMessage = 'TypeScript setup is working correctly!'