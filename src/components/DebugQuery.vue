<template>
  <div class="p-4 bg-gray-100 rounded">
    <h3 class="font-bold mb-2">Debug: Potential Users Query</h3>
    <div v-if="loading">Loading...</div>
    <div v-if="error" class="text-red-500">Error: {{ error.message }}</div>
    <div v-if="result">
      <p><strong>Users found:</strong> {{ result.potentialUsers?.length || 0 }}</p>
      <div v-if="result.potentialUsers" class="mt-2">
        <div v-for="user in result.potentialUsers" :key="user.id" class="border p-2 mb-2">
          <p><strong>{{ user.fullName }}</strong> ({{ user.age }})</p>
          <p>Gender: {{ user.gender }}</p>
          <p>Bio: {{ user.bio }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuery } from '@vue/apollo-composable'
import { POTENTIAL_USERS, type PotentialUsersResponse } from '@/graphql/swipe'

console.log('DebugQuery component loaded')

const { result, loading, error } = useQuery<PotentialUsersResponse>(
  POTENTIAL_USERS,
  { limit: 25 },
  {
    onResult: (result) => {
      console.log('Debug query result:', result)
    },
    onError: (error) => {
      console.log('Debug query error:', error)
    }
  }
)
</script>