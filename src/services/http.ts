// src/services/http.ts
import axios from 'axios'
import { useAuthStore } from '../stores/auth.store'

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  withXSRFToken: true,        // Axios >= 1.6
  xsrfCookieName: 'XSRF-TOKEN',
  xsrfHeaderName: 'X-XSRF-TOKEN',
  headers: { 'Content-Type': 'application/json' },
})

// AT en memoria
export function setAccessToken(token: string | null) {
  const s = useAuthStore()
  s.accessToken = token
}
export function getAccessToken() {
  const s = useAuthStore()
  return s.accessToken
}

// Inyecta Authorization si hay AT
http.interceptors.request.use((config) => {
  const at = getAccessToken()
  if (at) {
    config.headers = config.headers || {}
    ;(config.headers as any)['Authorization'] = `Bearer ${at}`
  }
  return config
})

let refreshing = false
let queue: (() => void)[] = []

async function doRefresh() {
  const s = useAuthStore()
  try {
    const resp = await http.post('/auth/refresh', {})
    s.accessToken = resp.data.accessToken
    s.exp = resp.data.exp
    return true
  } catch {
    s.clear()
    return false
  }
}

http.interceptors.response.use(
  (r) => r,
  async (error) => {
    const original = error.config
    if (!original || original._retry) throw error

    const is401 = error.response?.status === 401
    const isAuthPath =
      original.url?.includes('/auth/login') || original.url?.includes('/auth/refresh')

    if (is401 && !isAuthPath) {
      if (refreshing) {
        await new Promise<void>((resolve) => queue.push(resolve))
      } else {
        refreshing = true
        const ok = await doRefresh()
        refreshing = false
        queue.splice(0).forEach((fn) => fn())
        if (!ok) return Promise.reject(error)
      }
      ;(original as any)._retry = true
      return http(original)
    }
    return Promise.reject(error)
  }
)

// Helper opcional: fija XSRF cookie si el navegador la bloquea
export async function ensureCsrf() {
  try {
    await http.get('/auth/csrf')
  } catch {}
}
