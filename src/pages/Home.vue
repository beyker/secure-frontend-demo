<template>
<div style="max-width:720px;margin:2rem auto">
<h2>Home (privada)</h2>
<pre>{{ s.user }}</pre>
<div style="display:flex;gap:.5rem;margin-top:1rem">
<button @click="whoami">WhoAmI</button>
<button @click="refresh">Refresh</button>
<button @click="logout">Logout</button>
<button @click="goPwd">Cambio de clave</button>
</div>
</div>
</template>
<script setup lang="ts">
import { useAuthStore } from '../stores/auth.store'
import { http } from '../services/http'
import { useRouter } from 'vue-router'


const s = useAuthStore()
const router = useRouter()


async function whoami(){ await s.whoami() }
async function refresh(){ await s.refresh() }
async function logout(){ await http.post('/auth/logout', {}); s.clear(); router.push('/login') }
function goPwd(){ router.push('/password-change') }
</script>