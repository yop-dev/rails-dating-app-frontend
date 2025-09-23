<template>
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
        v-if="isVisible"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        @click="closeModal"
      >
        <div
          class="relative bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 rounded-2xl p-1 max-w-md w-full mx-4"
          @click.stop
        >
          <div class="bg-white rounded-xl p-8 text-center">
            <!-- Close button -->
            <button
              @click="closeModal"
              class="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
            >
              <svg class="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <!-- Match animation -->
            <div class="mb-6">
              <div class="text-6xl animate-bounce">🎉</div>
              <h2 class="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-red-500 mt-2">
                It's a Match!
              </h2>
            </div>

            <!-- User photos -->
            <div class="flex justify-center items-center space-x-4 mb-6">
              <div class="relative">
                <img
                  :src="currentUser?.primaryPhotoUrl || '/default-avatar.png'"
                  :alt="currentUser?.fullName"
                  class="w-20 h-20 rounded-full object-cover border-4 border-pink-400 shadow-lg"
                />
                <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>

              <div class="text-pink-500 text-2xl animate-pulse">💕</div>

              <div class="relative">
                <img
                  :src="matchedUser?.primaryPhotoUrl || '/default-avatar.png'"
                  :alt="matchedUser?.fullName"
                  class="w-20 h-20 rounded-full object-cover border-4 border-pink-400 shadow-lg"
                />
                <div class="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                  <svg class="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>

            <!-- Match details -->
            <div class="mb-6">
              <p class="text-gray-600 text-sm mb-2">
                You and {{ matchedUser?.firstName }} liked each other!
              </p>
              <p class="text-2xl font-semibold text-gray-800">
                {{ currentUser?.firstName }} 💖 {{ matchedUser?.firstName }}
              </p>
            </div>

            <!-- Action buttons -->
            <div class="flex space-x-3">
              <button
                @click="keepSwiping"
                class="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
              >
                Keep Swiping
              </button>
              <button
                @click="sendMessage"
                class="flex-1 px-4 py-3 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-xl font-medium hover:from-pink-600 hover:to-red-600 transition-colors shadow-lg"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { Match } from '@/graphql/swipe'

interface Props {
  match: Match | null
  show: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  close: []
  keepSwiping: []
  sendMessage: [match: Match]
}>()

const router = useRouter()
const authStore = useAuthStore()

const isVisible = ref(false)

// Get current user from auth store
const currentUser = computed(() => authStore.user)

// Determine which user is the matched user (not the current user)
const matchedUser = computed(() => {
  if (!props.match || !currentUser.value) return null
  
  if (props.match.userOne.id === currentUser.value.id) {
    return props.match.userTwo
  } else {
    return props.match.userOne
  }
})

// Watch for show prop changes
watch(() => props.show, (newShow) => {
  if (newShow && props.match) {
    isVisible.value = true
  } else {
    isVisible.value = false
  }
}, { immediate: true })

// Modal actions
const closeModal = () => {
  isVisible.value = false
  emit('close')
}

const keepSwiping = () => {
  closeModal()
  emit('keepSwiping')
}

const sendMessage = () => {
  if (props.match) {
    closeModal()
    emit('sendMessage', props.match)
    // Navigate to messages view with the conversation
    router.push('/messages')
  }
}
</script>

<style scoped>
/* Additional animations */
@keyframes heartbeat {
  0% {
    transform: scale(1);
  }
  14% {
    transform: scale(1.3);
  }
  28% {
    transform: scale(1);
  }
  42% {
    transform: scale(1.3);
  }
  70% {
    transform: scale(1);
  }
}

.animate-heartbeat {
  animation: heartbeat 1.5s ease-in-out infinite;
}
</style>