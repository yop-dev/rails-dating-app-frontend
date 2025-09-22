import { DefaultApolloClient } from '@vue/apollo-composable'
import type { App } from 'vue'
import { apolloClient } from '../apollo/client'

export function installApollo(app: App) {
  app.provide(DefaultApolloClient, apolloClient)
}
