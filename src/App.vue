<script setup lang="ts">
import { ref } from 'vue'
import ExampleApolloUsage from './components/ExampleApolloUsage.vue'
import AuthExample from './components/AuthExample.vue'

const showApolloExample = ref(false)
const showAuthExample = ref(false)
</script>

<template>
  <div id="app">
    <header class="app-header">
      <h1>🔥 Tinder Clone - Vue 3 + Apollo GraphQL</h1>
      <p class="subtitle">Modern Dating App with TypeScript</p>
    </header>

    <main class="main-content">
      <div class="feature-grid">
        <div class="feature-card">
          <h3>✅ Vue 3 Setup Complete</h3>
          <p>Composition API, TypeScript, and Vite configured</p>
        </div>
        
        <div class="feature-card">
          <h3>🚀 Apollo GraphQL Ready</h3>
          <p>GraphQL client configured with authentication</p>
        </div>
        
        <div class="feature-card">
          <h3>🎨 Modern UI Framework</h3>
          <p>Tailwind CSS and component library integrated</p>
        </div>
        
        <div class="feature-card">
          <h3>🛡️ TypeScript Enabled</h3>
          <p>Full type safety for robust development</p>
        </div>
      </div>

      <div class="demo-section">
        <div class="demo-buttons">
          <button 
            @click="showApolloExample = !showApolloExample"
            class="demo-button"
          >
            {{ showApolloExample ? '🔼 Hide' : '▶️ Test' }} Apollo GraphQL
          </button>
          
          <button 
            @click="showAuthExample = !showAuthExample"
            class="demo-button"
          >
            {{ showAuthExample ? '🔼 Hide' : '🔐 Test' }} Authentication Store
          </button>
        </div>
        
        <div v-if="showApolloExample" class="demo-content">
          <ExampleApolloUsage />
        </div>
        
        <div v-if="showAuthExample" class="demo-content">
          <AuthExample />
        </div>
      </div>
    </main>

    <footer class="app-footer">
      <p>Ready to implement: Authentication • Swiping • Matching • Messaging • Admin Dashboard</p>
    </footer>
  </div>
</template>

<style scoped>
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.app-header {
  text-align: center;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.1);
}

.app-header h1 {
  font-size: 2.5rem;
  margin: 0;
  background: linear-gradient(45deg, #ff6b6b, #ffa500);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 1.2rem;
  margin: 0.5rem 0 0 0;
  opacity: 0.9;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.feature-card {
  background: rgba(255, 255, 255, 0.1);
  padding: 1.5rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
}

.feature-card h3 {
  margin: 0 0 1rem 0;
  font-size: 1.3rem;
}

.feature-card p {
  margin: 0;
  opacity: 0.9;
  line-height: 1.5;
}

.demo-section {
  text-align: center;
  margin-top: 2rem;
}

.demo-button {
  background: linear-gradient(45deg, #ff6b6b, #ffa500);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.demo-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

.demo-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.demo-content {
  margin-top: 2rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 2rem;
  border-radius: 12px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.app-footer {
  text-align: center;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.2);
  margin-top: auto;
}

.app-footer p {
  margin: 0;
  opacity: 0.8;
  font-size: 0.9rem;
}
</style>
