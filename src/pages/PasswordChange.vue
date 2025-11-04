<template>
<div style="max-width:480px;margin:2rem auto;padding:1.5rem;border:1px solid #ddd;border-radius:12px">
<h2>Cambiar contraseña</h2>
<form @submit.prevent="submit">
<label>Actual<input v-model="curr" type="password" required /></label>
<label>Nueva<input v-model="next" type="password" required placeholder="Min 8, mayús, minús, dígito"/></label>
<button :disabled="loading">Guardar</button>
<p v-if="msg" :style="{color: ok? '#064' : '#b00'}">{{ msg }}</p>
</form>
</div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { http } from '../services/http'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'


const curr = ref('Password1')
const next = ref('Password2')
const loading = ref(false)
const msg = ref('')
const ok = ref(false)
const router = useRouter()
const s = useAuthStore()


async function submit(){
loading.value = true
msg.value = ''
try{
const r = await http.post('/auth/change-password', { currentPassword: curr.value, newPassword: next.value })
ok.value = true
msg.value = 'Contraseña cambiada. Vuelve a iniciar sesión.'
await http.post('/auth/logout', {})
s.clear()
router.push('/login')
}catch(e:any){ ok.value=false; msg.value = e?.response?.data?.message || 'Error' }
finally{ loading.value=false }
}
</script>
<style scoped>
label{display:block;margin:.5rem 0}
input{width:100%;padding:.5rem;margin-top:.25rem}
button{margin-top:1rem;padding:.5rem 1rem}
</style>