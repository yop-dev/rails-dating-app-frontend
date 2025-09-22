<template>
  <div>
    <h2>Example Apollo Usage</h2>
    
    <!-- Loading state -->
    <div v-if="loading">Loading current user...</div>
    
    <!-- Error state -->
    <div v-else-if="error" class="error">
      Error: {{ error.message }}
    </div>
    
    <!-- Success state -->
    <div v-else-if="result">
      <h3>Current User:</h3>
      <p>Name: {{ result.currentUser?.firstName }} {{ result.currentUser?.lastName }}</p>
      <p>Email: {{ result.currentUser?.email }}</p>
    </div>
    
    <!-- No data -->
    <div v-else>
      No user data available
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

// Define the GraphQL query
const CURRENT_USER = gql`
  query CurrentUser {
    currentUser {
      id
      firstName
      lastName
      email
      age
      bio
      gender
      genderInterest
      primaryPhotoUrl
    }
  }
`

// Use the query with Vue Apollo Composable API
const { result, loading, error } = useQuery(CURRENT_USER)
</script>

<style scoped>
.error {
  color: red;
  padding: 1rem;
  border: 1px solid red;
  border-radius: 4px;
  background-color: #ffe6e6;
}
</style>