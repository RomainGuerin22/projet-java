<template>
  <div style="max-width:400px;margin:3rem auto">
    <h2>Connexion</h2>
    <div v-if="error" style="color:red;margin-bottom:1rem">{{ error }}</div>
    <div style="display:flex;flex-direction:column;gap:1rem">
      <input v-model="username" placeholder="Nom d'utilisateur"
        style="padding:0.7rem;border:1px solid #ccc;border-radius:4px" />
      <input v-model="password" type="password" placeholder="Mot de passe"
        style="padding:0.7rem;border:1px solid #ccc;border-radius:4px" />
      <button @click="login"
        style="padding:0.7rem;background:#2c3e50;color:white;border:none;border-radius:4px;cursor:pointer">
        Se connecter
      </button>
      <p>Pas de compte ? <router-link to="/register">S'inscrire</router-link></p>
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
const password = ref('')
const error = ref('')

const login = async () => {
  try {
    await auth.login(username.value, password.value)
    router.push(auth.isAdmin ? '/admin' : '/')
  } catch (e) {
    error.value = 'Identifiants incorrects'
  }
}
</script>
