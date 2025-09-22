import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './style.css'
import App from './App.vue'
import router from './router'
import { installApollo } from './plugins/apollo'

const app = createApp(App)

// Install Pinia
app.use(createPinia())

// Install Vue Router
app.use(router)

// Install Apollo
installApollo(app)

app.mount('#app')
