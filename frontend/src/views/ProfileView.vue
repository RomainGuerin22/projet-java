<template>
  <div style="max-width:500px;margin:0 auto">
    <h1>Mon profil</h1>
    <div style="background:#f9f9f9;padding:1.5rem;border-radius:8px;border:1px solid #ddd">
      <p><strong>Nom d'utilisateur :</strong> {{ auth.user?.username }}</p>
      <p><strong>Rôle :</strong> {{ auth.user?.role }}</p>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()
</script>
