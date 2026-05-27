<template>
  <div style="max-width:400px;margin:3rem auto">
    <h2>Inscription</h2>
    <div v-if="error" style="color:red;margin-bottom:1rem">{{ error }}</div>
    <div style="display:flex;flex-direction:column;gap:1rem">
      <input v-model="username" placeholder="Nom d'utilisateur"
        style="padding:0.7rem;border:1px solid #ccc;border-radius:4px" />
      <input v-model="email" type="email" placeholder="Email"
        style="padding:0.7rem;border:1px solid #ccc;border-radius:4px" />
      <input v-model="password" type="password" placeholder="Mot de passe"
        style="padding:0.7rem;border:1px solid #ccc;border-radius:4px" />
      <button @click="register"
        style="padding:0.7rem;background:#27ae60;color:white;border:none;border-radius:4px;cursor:pointer">
        S'inscrire
      </button>
      <p>Déjà un compte ? <router-link to="/login">Se connecter</router-link></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()
const username = ref('')
const email = ref('')
const password = ref('')
const error = ref('')

const register = async () => {
  try {
    await auth.register(username.value, email.value, password.value)
    router.push('/')
  } catch (e) {
    error.value = e.response?.data?.message || 'Erreur lors de l\'inscription'
  }
}
</script>
