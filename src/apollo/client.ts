import { ApolloClient, InMemoryCache } from '@apollo/client/core'
import { setContext } from '@apollo/client/link/context'
import { onError } from '@apollo/client/link/error'
import { createUploadLink } from 'apollo-upload-client'

// Load Apollo error messages in development
if (import.meta.env.DEV) {
  import('@apollo/client/dev').then(({ loadErrorMessages, loadDevMessages }) => {
    loadDevMessages()
    loadErrorMessages()
  })
}

const uploadLink = createUploadLink({
    uri: 'http://localhost:3000/graphql',
})

const authLink = setContext((_, { headers }) => {
    // Always get the freshest token from localStorage
    const token = localStorage.getItem('authToken')
    
    console.log('Apollo authLink - Token found:', !!token) // Debug log
    
    return {
        headers: {
            ...headers,
            authorization: token ? `Bearer ${token}` : '',
        }
    }
})

const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
    if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) => {
            console.error(`GraphQL error: Message: ${message}, Location: ${locations}, Path: ${path}`)
        })
    }
    if (networkError) {
        console.error(`Network error: ${networkError}`)
        // If it's an auth error, could handle token refresh here
        if ('statusCode' in networkError && networkError.statusCode === 401) {
            localStorage.removeItem('authToken')
            window.location.href = '/login'
        }
    }
})

export const apolloClient = new ApolloClient({
    link: errorLink.concat(authLink.concat(uploadLink)),
    cache: new InMemoryCache(),
    defaultOptions: {
        watchQuery: {
            fetchPolicy: 'cache-and-network',
        },
        query: {
            fetchPolicy: 'network-only', // Changed to always fetch fresh data
        },
    },
})
