<template>
  <div class="min-h-screen bg-gradient-to-br from-pink-50 to-red-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500">
              🔥 Discover
            </h1>
          </div>
          
          <!-- Profile and actions -->
          <div class="flex items-center space-x-4">
            <button
              @click="$router.push('/matches')"
              class="p-2 text-gray-500 hover:text-pink-500 transition-colors relative"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span v-if="matchCount > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {{ matchCount }}
              </span>
            </button>
            
            <button
              @click="$router.push('/messages')"
              class="p-2 text-gray-500 hover:text-pink-500 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.955 8.955 0 01-4.126-.98L3 20l1.98-5.874A8.955 8.955 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z" />
              </svg>
            </button>

            <div class="relative">
              <button
                @click="showUserMenu = !showUserMenu"
                class="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <img
                  :src="user?.primaryPhotoUrl || '/default-avatar.png'"
                  :alt="user?.fullName"
                  class="w-8 h-8 rounded-full object-cover"
                />
                <span class="text-sm font-medium text-gray-700">{{ user?.firstName }}</span>
              </button>
              
              <!-- User menu dropdown -->
              <div
                v-if="showUserMenu"
                class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10"
              >
                <button
                  @click="authStore.logout(); $router.push('/login')"
                  class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading state -->
      <div v-if="loading" class="flex justify-center items-center h-96">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="text-center py-12">
        <div class="text-red-500 text-lg mb-4">{{ error }}</div>
        <button
          @click="refetch"
          class="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
        >
          Try Again
        </button>
      </div>

      <!-- No more users -->
      <div v-else-if="users.length === 0" class="text-center py-12">
        <div class="text-6xl mb-4">🎉</div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">You're all caught up!</h2>
        <p class="text-gray-600 mb-6">Check back later for more people to discover.</p>
        <button
          @click="refetch"
          class="px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg hover:from-pink-600 hover:to-red-600 transition-colors"
        >
          Refresh
        </button>
      </div>

      <!-- Swipe cards -->
      <div v-else class="flex justify-center items-center min-h-96">
        <div class="card-stack">
          <!-- Stack of cards -->
          <SwipeCard
            v-for="(user, index) in visibleUsers"
            :key="user.id"
            :user="user"
            :z-index="index"
            @like="handleLike"
            @dislike="handleDislike"
            @remove="handleRemove"
            class="absolute inset-0"
            :class="{ 'pointer-events-none': index > 0 }"
            :style="{ 
              zIndex: visibleUsers.length - index,
              transform: `translateY(${index * 2}px) scale(${1 - index * 0.02})`,
            }"
          />
        </div>
      </div>

      <!-- Actions bar -->
      <div v-if="users.length > 0" class="flex justify-center mt-8">
        <div class="flex items-center space-x-8 bg-white rounded-full shadow-xl px-8 py-4 border border-gray-100">
          <!-- Dislike button -->
          <button
            @click="() => { console.log('Dislike button clicked'); handleDislike(currentUser) }"
            class="w-16 h-16 bg-gradient-to-br from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            :disabled="isProcessing"
            :class="{ 'opacity-50 cursor-not-allowed': isProcessing }"
          >
            <svg class="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </button>
          
          <!-- Like button -->
          <button
            @click="() => { console.log('Like button clicked'); handleLike(currentUser) }"
            class="w-16 h-16 bg-gradient-to-br from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-full flex items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            :disabled="isProcessing"
            :class="{ 'opacity-50 cursor-not-allowed': isProcessing }"
          >
            <svg class="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </main>

    <!-- Match modal -->
    <MatchModal
      :match="newMatch"
      :show="showMatchModal"
      @close="showMatchModal = false"
      @keep-swiping="showMatchModal = false"
      @send-message="handleSendMessage"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

console.log('SwipeView component loaded') // Debug log
import { useQuery, useMutation } from '@vue/apollo-composable'
import { useAuthStore } from '@/stores/auth'
import SwipeCard from '@/components/SwipeCard.vue'
import MatchModal from '@/components/MatchModal.vue'
import {
  POTENTIAL_USERS,
  LIKE_USER,
  DISLIKE_USER,
  type PotentialUser,
  type Match,
  type PotentialUsersResponse,
  type LikeUserResponse,
  type DislikeUserResponse
} from '@/graphql/swipe'

const authStore = useAuthStore()

console.log('SwipeView setup - authStore user:', authStore.user) // Debug log

// Reactive state
const users = ref<PotentialUser[]>([])
const showUserMenu = ref(false)
const isProcessing = ref(false)
const showMatchModal = ref(false)
const newMatch = ref<Match | null>(null)
const matchCount = ref(0)

// Get current user
const user = computed(() => authStore.user)
const currentUser = computed(() => users.value[0] || null)
const visibleUsers = computed(() => {
  console.log('Visible users computed - total users:', users.value.length) // Debug log
  return users.value.slice(0, 3) // Show max 3 cards in stack
})

// GraphQL queries and mutations
console.log('Setting up potentialUsers query...') // Debug log
const { result, loading, error, refetch } = useQuery<PotentialUsersResponse>(
  POTENTIAL_USERS,
  { limit: 25 },
  {
    onResult: (result) => {
      console.log('PotentialUsers query result:', result) // Debug log
      if (result?.potentialUsers) {
        console.log('Found potential users:', result.potentialUsers.length) // Debug log
        users.value = [...result.potentialUsers]
      } else {
        console.log('No potential users in result:', result) // Debug log
      }
    },
    onError: (error) => {
      console.log('PotentialUsers query error:', error) // Debug log
    },
    fetchPolicy: 'cache-and-network'
  }
)

const { mutate: likeUser } = useMutation<LikeUserResponse>(LIKE_USER)
const { mutate: dislikeUser } = useMutation<DislikeUserResponse>(DISLIKE_USER)

// Watch for result changes and update users array
watch(
  () => result.value,
  (newResult) => {
    console.log('Result watcher triggered:', newResult) // Debug log
    if (newResult?.potentialUsers) {
      console.log('Updating users array with:', newResult.potentialUsers.length, 'users') // Debug log
      users.value = [...newResult.potentialUsers]
    }
  },
  { immediate: true }
)

// Event handlers
const handleLike = async (user: PotentialUser) => {
  console.log('handleLike called with user:', user) // Debug log
  if (isProcessing.value || !user) {
    console.log('handleLike blocked - processing:', isProcessing.value, 'user:', !!user) // Debug log
    return
  }
  
  isProcessing.value = true
  
  try {
    console.log('Calling likeUser mutation with targetUserId:', user.id) // Debug log
    const result = await likeUser({ targetUserId: user.id })
    console.log('likeUser result:', result) // Debug log
    console.log('likeUser data:', result?.data) // Debug log
    console.log('matchCreated:', result?.data?.likeUser?.matchCreated) // Debug log
    console.log('match object:', result?.data?.likeUser?.match) // Debug log
    
    if (result?.data?.likeUser.matchCreated && result.data.likeUser.match) {
      // Show match modal
      newMatch.value = result.data.likeUser.match
      showMatchModal.value = true
      matchCount.value++
      console.log('Match created! Match object:', result.data.likeUser.match) // Debug log
    } else {
      console.log('No match created') // Debug log
    }
    
    // Remove the card from the stack
    handleRemove(user)
  } catch (err) {
    console.error('Error liking user:', err)
  } finally {
    isProcessing.value = false
  }
}

const handleDislike = async (user: PotentialUser) => {
  console.log('handleDislike called with user:', user) // Debug log
  if (isProcessing.value || !user) {
    console.log('handleDislike blocked - processing:', isProcessing.value, 'user:', !!user) // Debug log
    return
  }
  
  isProcessing.value = true
  
  try {
    console.log('Calling dislikeUser mutation with targetUserId:', user.id) // Debug log
    const result = await dislikeUser({ targetUserId: user.id })
    console.log('dislikeUser result:', result) // Debug log
    
    // Remove the card from the stack
    handleRemove(user)
  } catch (err) {
    console.error('Error disliking user:', err)
  } finally {
    isProcessing.value = false
  }
}

const handleRemove = (user: PotentialUser) => {
  // Remove the user from the list
  const index = users.value.findIndex(u => u.id === user.id)
  if (index > -1) {
    users.value.splice(index, 1)
  }
  
  // Load more users if we're running low
  if (users.value.length < 5) {
    refetch()
  }
}

const handleSendMessage = (match: Match) => {
  // Navigate to messages view
  // This will be implemented when we create the messaging system
  console.log('Send message to match:', match)
}

// Close user menu when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (!target.closest('.relative')) {
    showUserMenu.value = false
  }
}

// Keyboard shortcuts
const handleKeydown = (event: KeyboardEvent) => {
  if (!currentUser.value || isProcessing.value) return
  
  switch (event.key) {
    case 'ArrowLeft':
    case 'x':
      event.preventDefault()
      handleDislike(currentUser.value)
      break
    case 'ArrowRight':
    case 'h':
      event.preventDefault()
      handleLike(currentUser.value)
      break
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
/* Additional styles for stack effect */
.swipe-stack {
  perspective: 1000px;
}

/* Ensure proper card stacking */
.card-stack {
  position: relative;
  width: 320px;
  height: 384px;
}

.card-stack .swipe-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
