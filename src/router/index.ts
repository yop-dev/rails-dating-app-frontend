import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/swipe'
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/register',
      name: 'register', 
      component: () => import('@/views/RegisterView.vue'),
      meta: { requiresGuest: true }
    },
    {
      path: '/dashboard',
      redirect: '/swipe'
    },
    {
      path: '/swipe',
      name: 'swipe',
      component: () => import('@/views/SwipeView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/matches',
      name: 'matches',
      component: () => import('@/views/MatchesView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue')
    }
  ]
})

// Navigation guards
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()
  
  console.log('Router guard - token:', !!authStore.token, 'user:', !!authStore.user, 'initialized:', authStore.initialized) // Debug log
  
  // Wait for auth initialization to complete
  if (!authStore.initialized) {
    console.log('Auth not initialized, waiting...') // Debug log
    // Wait for initialization to complete
    const checkInitialized = () => {
      return new Promise<void>((resolve) => {
        const check = () => {
          if (authStore.initialized) {
            resolve()
          } else {
            setTimeout(check, 50) // Check every 50ms
          }
        }
        check()
      })
    }
    await checkInitialized()
    console.log('Auth initialization complete') // Debug log
  }

  // Handle guest-only routes (login/register)
  if (to.meta.requiresGuest && authStore.isAuthenticated) {
    console.log('Guest route but user is authenticated, redirecting to swipe') // Debug log
    return next('/swipe')
  }

  // Handle protected routes
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    console.log('Protected route but user not authenticated, redirecting to login') // Debug log
    return next('/login')
  }

  console.log('Navigation allowed to:', to.path) // Debug log
  next()
})

export default router