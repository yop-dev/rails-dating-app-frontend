<template>
  <div
    ref="cardRef"
    class="swipe-card relative w-80 h-96 bg-white rounded-xl shadow-lg overflow-hidden cursor-grab active:cursor-grabbing select-none"
    :class="cardClass"
    :style="cardStyle"
    @mousedown="onMouseDown"
    @touchstart="onTouchStart"
  >
    <!-- Main Photo -->
    <div class="relative h-full">
      <img
        :src="currentPhoto?.url || user.primaryPhotoUrl || '/default-avatar.png'"
        :alt="`${user.fullName}'s photo`"
        class="w-full h-full object-cover"
        @error="handleImageError"
      />
      
      <!-- Photo indicators -->
      <div v-if="user.photos && user.photos.length > 1" class="absolute top-4 left-1/2 transform -translate-x-1/2 flex space-x-1">
        <div
          v-for="(photo, index) in user.photos"
          :key="photo.id"
          class="w-12 h-1 rounded-full transition-all duration-200"
          :class="index === currentPhotoIndex ? 'bg-white' : 'bg-white/30'"
        />
      </div>

      <!-- Photo navigation areas -->
      <div v-if="user.photos && user.photos.length > 1" class="absolute inset-0 flex">
        <button
          class="flex-1 bg-transparent"
          @click.stop="previousPhoto"
        />
        <button
          class="flex-1 bg-transparent"
          @click.stop="nextPhoto"
        />
      </div>

      <!-- Gradient overlay -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      <!-- User info -->
      <div class="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 class="text-2xl font-bold mb-1">
          {{ user.fullName }}, {{ user.age }}
        </h3>
        <p v-if="user.school" class="text-white/90 text-sm mb-2">
          📚 {{ user.school }}
        </p>
        <p class="text-white/80 text-sm line-clamp-3">
          {{ user.bio }}
        </p>
      </div>

      <!-- Swipe indicators -->
      <div
        v-if="swipeDirection === 'right'"
        class="absolute inset-0 flex items-center justify-center bg-green-500/20"
      >
        <div class="bg-green-500 text-white px-6 py-3 rounded-full font-bold text-xl transform rotate-12">
          LIKE
        </div>
      </div>
      
      <div
        v-if="swipeDirection === 'left'"
        class="absolute inset-0 flex items-center justify-center bg-red-500/20"
      >
        <div class="bg-red-500 text-white px-6 py-3 rounded-full font-bold text-xl transform -rotate-12">
          NOPE
        </div>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { PotentialUser } from '@/graphql/swipe'

interface Props {
  user: PotentialUser
  zIndex: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  like: [user: PotentialUser]
  dislike: [user: PotentialUser]
  remove: [user: PotentialUser]
}>()

// Card refs and state
const cardRef = ref<HTMLElement>()
const isDragging = ref(false)
const isAnimating = ref(false)
const startX = ref(0)
const startY = ref(0)
const currentX = ref(0)
const currentY = ref(0)
const swipeDirection = ref<'left' | 'right' | null>(null)

// Photo state
const currentPhotoIndex = ref(0)
const currentPhoto = computed(() => props.user.photos?.[currentPhotoIndex.value] || null)

// Computed styles
const cardClass = computed(() => ({
  'transition-transform duration-300 ease-out': !isDragging.value && !isAnimating.value,
  'z-10': isDragging.value,
}))

const cardStyle = computed(() => {
  if (!isDragging.value && !isAnimating.value) {
    // Let parent handle positioning when not dragging
    return {}
  }
  
  const rotation = currentX.value * 0.1
  const opacity = Math.max(0.3, 1 - Math.abs(currentX.value) / 300)
  
  return {
    transform: `translate(${currentX.value}px, ${currentY.value}px) rotate(${rotation}deg)`,
    opacity,
    zIndex: 30, // Higher z-index when dragging
  }
})

// Photo navigation
const nextPhoto = () => {
  if (props.user.photos && currentPhotoIndex.value < props.user.photos.length - 1) {
    currentPhotoIndex.value++
  }
}

const previousPhoto = () => {
  if (currentPhotoIndex.value > 0) {
    currentPhotoIndex.value--
  }
}

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  img.src = '/default-avatar.png'
}

// Mouse events
const onMouseDown = (e: MouseEvent) => {
  e.preventDefault()
  startDrag(e.clientX, e.clientY)
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mouseup', onMouseUp)
}

const onMouseMove = (e: MouseEvent) => {
  if (!isDragging.value) return
  updatePosition(e.clientX, e.clientY)
}

const onMouseUp = () => {
  endDrag()
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
}

// Touch events
const onTouchStart = (e: TouchEvent) => {
  const touch = e.touches[0]
  startDrag(touch.clientX, touch.clientY)
  document.addEventListener('touchmove', onTouchMove)
  document.addEventListener('touchend', onTouchEnd)
}

const onTouchMove = (e: TouchEvent) => {
  if (!isDragging.value) return
  e.preventDefault()
  const touch = e.touches[0]
  updatePosition(touch.clientX, touch.clientY)
}

const onTouchEnd = () => {
  endDrag()
  document.removeEventListener('touchmove', onTouchMove)
  document.removeEventListener('touchend', onTouchEnd)
}

// Drag logic
const startDrag = (x: number, y: number) => {
  isDragging.value = true
  startX.value = x
  startY.value = y
  currentX.value = 0
  currentY.value = 0
}

const updatePosition = (x: number, y: number) => {
  currentX.value = x - startX.value
  currentY.value = y - startY.value
  
  // Update swipe direction
  if (Math.abs(currentX.value) > 50) {
    swipeDirection.value = currentX.value > 0 ? 'right' : 'left'
  } else {
    swipeDirection.value = null
  }
}

const endDrag = () => {
  isDragging.value = false
  
  const threshold = 100
  const absX = Math.abs(currentX.value)
  
  if (absX > threshold) {
    // Swipe detected
    animateOut(currentX.value > 0 ? 'right' : 'left')
  } else {
    // Snap back
    currentX.value = 0
    currentY.value = 0
    swipeDirection.value = null
  }
}

const animateOut = (direction: 'left' | 'right') => {
  isAnimating.value = true
  const targetX = direction === 'right' ? 400 : -400
  
  if (cardRef.value) {
    cardRef.value.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out'
    cardRef.value.style.transform = `translate(${targetX}px, ${currentY.value}px) rotate(${targetX * 0.1}deg)`
    cardRef.value.style.opacity = '0'
  }
  
  setTimeout(() => {
    if (direction === 'right') {
      emit('like', props.user)
    } else {
      emit('dislike', props.user)
    }
    emit('remove', props.user)
  }, 300)
}


// Cleanup
onUnmounted(() => {
  document.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseup', onMouseUp)
  document.removeEventListener('touchmove', onTouchMove)
  document.removeEventListener('touchend', onTouchEnd)
})
</script>

<style scoped>
.swipe-card {
  touch-action: none;
  user-select: none;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>