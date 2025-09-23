<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <div class="flex items-center space-x-4">
            <button
              @click="$router.back()"
              class="p-2 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 class="text-2xl font-bold text-gray-900">
              💕 Your Matches
            </h1>
          </div>
          
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-500">
              {{ matches.length }} match{{ matches.length !== 1 ? 'es' : '' }}
            </span>
            <!-- Debug info -->
            <span class="text-xs text-blue-500" v-if="debugResult?.data?.currentUser">
              (User: {{ debugResult.data.currentUser.firstName }} #{{ debugResult.data.currentUser.id }})
            </span>
          </div>
        </div>
      </div>
    </header>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading state -->
      <div v-if="loading" class="flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="text-center py-12">
        <div class="text-red-500 text-lg mb-4">Error: {{ error.message || error }}</div>
        <div class="text-sm text-gray-600 mb-4">Check browser console for more details</div>
        <button
          @click="refetch"
          class="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors"
        >
          Try Again
        </button>
      </div>

      <!-- No matches -->
      <div v-else-if="matches.length === 0" class="text-center py-16">
        <div class="text-6xl mb-4">💔</div>
        <h2 class="text-2xl font-bold text-gray-800 mb-2">No matches yet</h2>
        <p class="text-gray-600 mb-8 max-w-md mx-auto">
          Keep swiping to find your perfect match! The more you swipe, the better your chances of finding someone special.
        </p>
        <button
          @click="$router.push('/')"
          class="px-6 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-lg hover:from-pink-600 hover:to-red-600 transition-colors"
        >
          Start Swiping
        </button>
        
        <!-- Debug section -->
        <div class="mt-8 p-4 bg-gray-100 rounded-lg text-sm text-gray-700">
          <h3 class="font-semibold mb-2">🔍 Debug Info:</h3>
          <div>Loading: {{ loading }}</div>
          <div>Error: {{ error ? (error.message || error) : 'None' }}</div>
          <div>Current User: {{ currentUser?.firstName }} (ID: {{ currentUser?.id }})</div>
          <div>Matches Count: {{ matches.length }}</div>
          <div class="mt-2">
            <button
              @click="refetch()"
              class="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 mr-2"
            >
              Refetch Matches
            </button>
            <button
              @click="testQuery"
              class="px-3 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 mr-2"
            >
              Test Current User
            </button>
            <button
              @click="testRawQuery"
              class="px-3 py-1 bg-purple-500 text-white rounded text-xs hover:bg-purple-600 mr-2"
            >
              Raw Query Test
            </button>
            <button
              @click="forceRefresh"
              class="px-3 py-1 bg-orange-500 text-white rounded text-xs hover:bg-orange-600"
            >
              Force Apollo Refresh
            </button>
          </div>
        </div>
      </div>

      <!-- Matches grid -->
      <div v-else>
        <!-- Filter/Sort options -->
        <div class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div class="mb-4 sm:mb-0">
            <p class="text-gray-600">
              These are people who also liked you back!
            </p>
          </div>
          <div class="flex items-center space-x-4">
            <select
              v-model="sortBy"
              class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        <!-- Matches grid -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <div
            v-for="match in sortedMatches"
            :key="match.id"
            class="group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
          >
            <!-- Match card -->
            <div class="aspect-w-3 aspect-h-4 relative">
              <img
                :src="getOtherUser(match)?.primaryPhotoUrl || '/default-avatar.png'"
                :alt="getOtherUser(match)?.fullName"
                class="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              
              <!-- Gradient overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              <!-- User info -->
              <div class="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 class="text-lg font-semibold">
                  {{ getOtherUser(match)?.fullName }}
                </h3>
                <p class="text-sm text-white/80">
                  {{ getOtherUser(match)?.age }} years old
                </p>
                <p class="text-xs text-white/70 mt-1">
                  Matched {{ formatDate(match.createdAt) }}
                </p>
              </div>

              <!-- Action buttons overlay -->
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                <button
                  @click="sendMessage(match)"
                  class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  💬 Message
                </button>
                <button
                  @click="showUnmatchModal(match)"
                  class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  💔 Unmatch
                </button>
              </div>
            </div>

            <!-- Match badge -->
            <div class="absolute top-2 left-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              ✨ Match
            </div>
          </div>
        </div>

        <!-- Load more button -->
        <div v-if="hasMoreMatches" class="text-center mt-8">
          <button
            @click="loadMore"
            :disabled="loadingMore"
            class="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <span v-if="loadingMore">Loading...</span>
            <span v-else>Load More</span>
          </button>
        </div>
      </div>
    </main>

    <!-- Unmatch confirmation modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="duration-300 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="unmatchModalMatch"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          @click="unmatchModalMatch = null"
        >
          <div
            class="bg-white rounded-xl p-6 max-w-sm w-full mx-4 shadow-xl"
            @click.stop
          >
            <div class="text-center">
              <div class="text-4xl mb-4">😔</div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">
                Unmatch with {{ getOtherUser(unmatchModalMatch)?.firstName }}?
              </h3>
              <p class="text-gray-600 text-sm mb-6">
                This action cannot be undone. You won't be able to message each other anymore.
              </p>
              <div class="flex space-x-3">
                <button
                  @click="unmatchModalMatch = null"
                  class="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  @click="confirmUnmatch"
                  :disabled="unmatchLoading"
                  class="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors disabled:opacity-50"
                >
                  <span v-if="unmatchLoading">Unmatching...</span>
                  <span v-else>Unmatch</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useQuery, useMutation } from '@vue/apollo-composable'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apolloClient } from '@/apollo/client'
import {
  MATCHES,
  UNMATCH_USER,
  DEBUG_CURRENT_USER,
  type Match,
  type MatchesResponse
} from '@/graphql/swipe'

const router = useRouter()
const authStore = useAuthStore()

// Reactive state
const matches = ref<Match[]>([])
const sortBy = ref<'newest' | 'oldest'>('newest')
const unmatchModalMatch = ref<Match | null>(null)
const unmatchLoading = ref(false)
const offset = ref(0)
const limit = 20
const hasMoreMatches = ref(true)
const loadingMore = ref(false)

// Current user
const currentUser = computed(() => authStore.user)

// GraphQL queries and mutations
const { loading, error, refetch, fetchMore, result } = useQuery<MatchesResponse>(
  MATCHES,
  { limit, offset: 0 },
  {
    onResult: (result) => {
      console.log('Matches query result:', result)
      console.log('Raw result data:', result.data)
      console.log('Raw matches array:', result.data?.matches)
      
      if (result.data?.matches) {
        console.log('Found matches:', result.data.matches.length)
        console.log('Setting matches to:', result.data.matches)
        matches.value = [...result.data.matches]
        hasMoreMatches.value = result.data.matches.length === limit
        console.log('Matches value after setting:', matches.value)
      } else {
        console.log('No matches data in result, clearing matches array')
        matches.value = []
      }
    },
    onError: (error) => {
      console.error('Matches query error:', error)
    },
    fetchPolicy: 'network-only' // Changed from 'cache-and-network' to always fetch fresh data
  }
)

const { mutate: unmatchUser } = useMutation(UNMATCH_USER)

// Watch for result changes to ensure matches array gets updated
watch(
  () => result.value,
  (newResult) => {
    console.log('Result watcher triggered:', newResult)
    if (newResult?.matches) {
      console.log('Updating matches array from watcher:', newResult.matches)
      matches.value = [...newResult.matches]
      hasMoreMatches.value = newResult.matches.length === limit
    }
  },
  { immediate: true }
)

// Debug query for current user
const { result: debugResult } = useQuery(DEBUG_CURRENT_USER, {}, {
  onResult: (result) => {
    console.log('Debug current user result:', result)
  },
  fetchPolicy: 'cache-and-network'
})

// Computed
const sortedMatches = computed(() => {
  const sorted = [...matches.value]
  if (sortBy.value === 'newest') {
    return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
  } else {
    return sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
  }
})

// Helper functions
const getOtherUser = (match: Match) => {
  if (!currentUser.value) return null
  return match.userOne.id === currentUser.value.id ? match.userTwo : match.userOne
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  const now = new Date()
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffInDays === 0) {
    return 'today'
  } else if (diffInDays === 1) {
    return 'yesterday'
  } else if (diffInDays < 7) {
    return `${diffInDays} days ago`
  } else {
    return date.toLocaleDateString()
  }
}

// Actions
const sendMessage = (match: Match) => {
  // Navigate to messages with this match
  router.push('/messages')
  // TODO: Focus on this conversation when messaging is implemented
}

const showUnmatchModal = (match: Match) => {
  unmatchModalMatch.value = match
}

const confirmUnmatch = async () => {
  if (!unmatchModalMatch.value) return
  
  unmatchLoading.value = true
  
  try {
    const otherUser = getOtherUser(unmatchModalMatch.value)
    if (!otherUser) return
    
    await unmatchUser({ targetUserId: otherUser.id })
    
    // Remove the match from the list
    const matchId = unmatchModalMatch.value.id
    matches.value = matches.value.filter(match => match.id !== matchId)
    
    unmatchModalMatch.value = null
  } catch (err) {
    console.error('Error unmatching user:', err)
    // TODO: Show error toast
  } finally {
    unmatchLoading.value = false
  }
}

const loadMore = async () => {
  if (loadingMore.value || !hasMoreMatches.value) return
  
  loadingMore.value = true
  offset.value += limit
  
  try {
    const result = await fetchMore({
      variables: {
        offset: offset.value,
        limit
      }
    })
    
    if (result?.data?.matches) {
      matches.value.push(...result.data.matches)
      hasMoreMatches.value = result.data.matches.length === limit
    }
  } catch (err) {
    console.error('Error loading more matches:', err)
  } finally {
    loadingMore.value = false
  }
}

// Debug function to test queries
const testQuery = async () => {
  console.log('=== MATCHES DEBUG TEST ===')
  console.log('Current user from auth store:', authStore.user)
  console.log('Current user from computed:', currentUser.value)
  console.log('Matches array:', matches.value)
  console.log('Loading state:', loading.value)
  console.log('Error state:', error.value)
  console.log('Debug result:', debugResult.value)
  
  // Test matches query manually
  console.log('\n--- Testing matches query manually ---')
  try {
    const result = await refetch()
    console.log('Manual refetch result:', result)
    if (result?.data) {
      console.log('Manual refetch data:', result.data)
    }
  } catch (err) {
    console.error('Manual refetch error:', err)
  }
  console.log('===========================')
}

// Test raw GraphQL query
const testRawQuery = async () => {
  console.log('=== RAW GRAPHQL TEST ===')
  
  // Test multiple queries to understand what's in the database
  const queries = [
    {
      name: 'Current User Check',
      query: `
        query CurrentUser {
          currentUser {
            id
            firstName
            lastName
            email
          }
        }
      `
    },
    {
      name: 'All Users Check', 
      query: `
        query AllUsers {
          potentialUsers(limit: 100) {
            id
            firstName
            lastName
          }
        }
      `
    },
    {
      name: 'Matches Check',
      query: `
        query TestMatches {
          matches(limit: 10) {
            id
            userOne {
              id
              firstName
            }
            userTwo {
              id
              firstName
            }
            createdAt
          }
        }
      `
    }
  ]
  
  // Also test mutations to see if they work
  const mutations = [
    {
      name: 'Test Like Mutation',
      query: `
        mutation TestLike($targetUserId: ID!) {
          likeUser(targetUserId: $targetUserId) {
            match {
              id
            }
            matchCreated
          }
        }
      `,
      variables: { targetUserId: "999" } // Use fake ID to test if mutation is reachable
    }
  ]
  
  // Debug token
  const token = localStorage.getItem('authToken')  // Fixed: was 'token', should be 'authToken'
  console.log('Using token:', token ? `${token.substring(0, 20)}...` : 'NO TOKEN')
  console.log('Token length:', token?.length || 0)
  
  for (const queryTest of queries) {
    console.log(`\n--- Testing: ${queryTest.name} ---`)
    
    try {
      const result = await fetch('http://localhost:3000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          query: queryTest.query
        })
      })
      
      const data = await result.json()
      console.log(`${queryTest.name} response:`, data)
      
      if (data.errors) {
        console.error(`${queryTest.name} errors:`, data.errors)
      }
      if (data.data) {
        console.log(`${queryTest.name} data:`, data.data)
        
        // Special logging for specific queries
        if (queryTest.name === 'All Users Check' && data.data.potentialUsers) {
          console.log(`Found ${data.data.potentialUsers.length} potential users`)
        }
        if (queryTest.name === 'Matches Check' && data.data.matches) {
          console.log(`Found ${data.data.matches.length} matches`)
        }
      }
    } catch (err) {
      console.error(`${queryTest.name} failed:`, err)
    }
  }
  
  // Test mutations
  console.log('\n=== TESTING MUTATIONS ===')
  for (const mutationTest of mutations) {
    console.log(`\n--- Testing: ${mutationTest.name} ---`)
    
    try {
      const result = await fetch('http://localhost:3000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          query: mutationTest.query,
          variables: mutationTest.variables
        })
      })
      
      const data = await result.json()
      console.log(`${mutationTest.name} response:`, data)
      
      if (data.errors) {
        console.error(`${mutationTest.name} errors:`, data.errors)
      }
    } catch (err) {
      console.error(`${mutationTest.name} failed:`, err)
    }
  }
  
  console.log('========================')
}

// Force refresh Apollo query
const forceRefresh = async () => {
  console.log('=== FORCE APOLLO REFRESH ===')
  
  try {
    // Force refetch with network-only policy (don't clear cache, just bypass it)
    const result = await refetch({ limit, offset: 0 })
    
    console.log('Force refresh result:', result)
    console.log('Result data:', result?.data)
    
    // Manually trigger the data update if onResult didn't fire
    if (result?.data?.matches) {
      console.log('Manually setting matches from refetch result:', result.data.matches)
      matches.value = [...result.data.matches]
      hasMoreMatches.value = result.data.matches.length === limit
    }
    
    console.log('Matches after refresh:', matches.value)
    console.log('Matches length:', matches.value.length)
    
  } catch (err) {
    console.error('Force refresh failed:', err)
  }
  
  console.log('==========================')
}
</script>

<style scoped>
.aspect-w-3 {
  position: relative;
  padding-bottom: calc(4 / 3 * 100%);
}

.aspect-w-3 > * {
  position: absolute;
  height: 100%;
  width: 100%;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}
</style>