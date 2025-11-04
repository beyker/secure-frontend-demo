import { defineStore } from 'pinia'
import { http } from '../services/http'


export const useAuthStore = defineStore('auth', {
state: () => ({
user: null as any,
accessToken: null as string | null,
exp: null as number | null,
hydrated: false,
}),
actions: {
async login(email: string, password: string) {
const resp = await http.post('/auth/login', { email, password })
this.user = resp.data.user
this.accessToken = resp.data.accessToken
this.exp = resp.data.exp
// opcional: smoke refresh para validar cookies
await http.post('/auth/refresh', {})
return true
},
async refresh() {
const r = await http.post('/auth/refresh', {})
this.accessToken = r.data.accessToken
this.exp = r.data.exp
},
async whoami() {
const r = await http.get('/auth/whoami')
this.user = r.data.user
},
clear() {
this.user = null
this.accessToken = null
this.exp = null
},
},
})