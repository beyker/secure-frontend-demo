<template>
<div style="max-width:420px;margin:4rem auto;padding:2rem;border:1px solid #ddd;border-radius:12px">
<h2>Login</h2>
<form @submit.prevent="onSubmit">
<label>Email<input v-model="email" required type="email" /></label>
<label>Clave<input v-model="password" type="password" required /></label>
<button :disabled="loading">Entrar</button>
<p v-if="error" style="color:#b00">{{ error }}</p>
</form>
</div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'


const s = useAuthStore()
const email = ref('demo@example.com')
const password = ref('Password1')
const loading = ref(false)
const error = ref('')
const router = useRouter()


async function onSubmit() {
loading.value = true
error.value = ''
try {
await s.login(email.value, password.value)
await s.whoami()
router.push('/')
} catch (e: any) {
error.value = e?.response?.data?.message || 'Error'
} finally { loading.value = false }
}
</script>
<style scoped>
label{display:block;margin:.5rem 0}
input{width:100%;padding:.5rem;margin-top:.25rem}
button{margin-top:1rem;padding:.5rem 1rem}
</style>