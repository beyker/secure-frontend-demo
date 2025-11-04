// src/main.ts
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'    // ⬅️ antes usábamos Home.vue (mal)

createApp(App).use(createPinia()).use(router).mount('#app')
