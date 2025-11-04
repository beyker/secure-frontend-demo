import { createRouter, createWebHistory } from 'vue-router'
import Login from './pages/Login.vue'
import Home from './pages/Home.vue'
import PasswordChange from './pages/PasswordChange.vue'
import { useAuthStore } from './stores/auth.store'


const router = createRouter({
history: createWebHistory(),
routes: [
{ path: '/login', component: Login, meta: { public: true } },
{ path: '/password-change', component: PasswordChange },
{ path: '/', component: Home },
],
})


router.beforeEach(async (to) => {
  const s = useAuthStore()
  if (!s.hydrated) {
    try { await s.refresh(); await s.whoami() } catch {}
    s.hydrated = true
  }
  if (!to.meta.public && !s.accessToken) {
    return { path: '/login', replace: true }   // ⬅️ evita historiales y bucles
  }
})



export default router