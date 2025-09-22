# Apollo GraphQL Setup for Vue 3

## Issue Resolution

The original error was:
```
Cannot find module '@vue/apollo-option' or its corresponding type declarations.ts(2307)
```

## Root Cause

The error occurred because the Vue 3 project was trying to use the **Options API** approach (`@vue/apollo-option`) instead of the modern **Composition API** approach (`@vue/apollo-composable`) that is recommended for Vue 3.

## Solution

### 1. Updated Apollo Plugin (`src/plugins/apollo.ts`)

```typescript
import { DefaultApolloClient } from '@vue/apollo-composable'
import type { App } from 'vue'
import { apolloClient } from '../apollo/client'

export function installApollo(app: App) {
  app.provide(DefaultApolloClient, apolloClient)
}
```

**Key Changes:**
- ✅ Uses `@vue/apollo-composable` instead of `@vue/apollo-option`
- ✅ Uses `app.provide(DefaultApolloClient, apolloClient)` pattern
- ✅ Uses `type` import for the App interface to satisfy TypeScript strict mode

### 2. Updated Main App Entry (`src/main.ts`)

```typescript
import { createApp } from 'vue'
import App from './App.vue'
import { installApollo } from './plugins/apollo'

const app = createApp(App)

// Install Apollo
installApollo(app)

app.mount('#app')
```

## Usage in Vue Components

### Using the Composition API (Recommended)

```vue
<template>
  <div>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">Error: {{ error.message }}</div>
    <div v-else-if="result">
      <h3>{{ result.currentUser?.firstName }}</h3>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useQuery } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const CURRENT_USER = gql`
  query CurrentUser {
    currentUser {
      id
      firstName
      lastName
      email
    }
  }
`

const { result, loading, error } = useQuery(CURRENT_USER)
</script>
```

### Available Composables

- `useQuery()` - For GraphQL queries
- `useMutation()` - For GraphQL mutations
- `useSubscription()` - For GraphQL subscriptions
- `useLazyQuery()` - For queries that should be triggered manually

### Example Mutation

```vue
<script setup lang="ts">
import { useMutation } from '@vue/apollo-composable'
import gql from 'graphql-tag'

const LOGIN_USER = gql`
  mutation LoginUser($email: String!, $password: String!) {
    loginUser(email: $email, password: $password) {
      user { id, firstName, lastName }
      token
    }
  }
`

const { mutate: loginUser, loading, error } = useMutation(LOGIN_USER)

async function handleLogin(email: string, password: string) {
  try {
    const result = await loginUser({ email, password })
    console.log('Login successful:', result?.data?.loginUser)
  } catch (err) {
    console.error('Login failed:', err)
  }
}
</script>
```

## Apollo Client Configuration

The Apollo Client is configured in `src/apollo/client.ts`:

```typescript
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client/core'
import { setContext } from '@apollo/client/link/context'

const httpLink = createHttpLink({
    uri: 'http://localhost:3000/graphql',
})

const authLink = setContext((_, { headers }) => {
    const token = localStorage.getItem('authToken')
    return {
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : '',
        }
    }
})

export const apolloClient = new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache(),
    defaultOptions: {
        watchQuery: {
            fetchPolicy: 'cache-and-network',
        },
    },
})
```

## Benefits of This Setup

1. **Vue 3 Native** - Uses the modern Composition API
2. **TypeScript Ready** - Full TypeScript support with proper types
3. **Auto Authentication** - Automatically includes JWT tokens in requests
4. **Caching** - Built-in InMemoryCache for optimal performance
5. **Error Handling** - Comprehensive error handling in components

## Verification

Run these commands to verify everything works:

```bash
# Type checking
npm run type-check

# Build test
npm run build-only

# Development server
npm run dev
```

All should complete without errors.

## Next Steps

You can now implement the Tinder clone features using Apollo GraphQL:

1. **Authentication** - Login/Register with JWT tokens
2. **Profile Management** - Update profile, photo uploads
3. **Swiping** - Like/dislike users with real-time matching
4. **Messaging** - Real-time conversations
5. **Admin Dashboard** - User management and analytics

See `src/components/ExampleApolloUsage.vue` for a working example.