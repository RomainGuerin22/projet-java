<template>
  <div>
    <nav style="background:#2c3e50;padding:1rem;display:flex;gap:1rem;align-items:center">
      <router-link to="/" style="color:white;text-decoration:none;font-weight:bold">🛒 E-Commerce</router-link>
      <router-link to="/" style="color:#ccc;text-decoration:none">Produits</router-link>
      <template v-if="auth.isAuthenticated">
        <router-link to="/profile" style="color:#ccc;text-decoration:none">Profil</router-link>
        <router-link to="/orders" style="color:#ccc;text-decoration:none">Mes commandes</router-link>
        <router-link v-if="auth.isAdmin" to="/admin" style="color:#e74c3c;text-decoration:none;font-weight:bold">Admin</router-link>
        <span style="color:#ccc;margin-left:auto">{{ auth.user?.username }}</span>
        <button @click="logout" style="background:#e74c3c;color:white;border:none;padding:0.3rem 0.8rem;cursor:pointer;border-radius:4px">Déconnexion</button>
      </template>
      <template v-else>
        <router-link to="/login" style="color:#ccc;text-decoration:none;margin-left:auto">Connexion</router-link>
        <router-link to="/register" style="color:#ccc;text-decoration:none">Inscription</router-link>
      </template>
    </nav>
    <main style="max-width:1200px;margin:2rem auto;padding:0 1rem">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from './stores/Auth'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()
const logout = () => { auth.logout(); router.push('/login') }
</script>