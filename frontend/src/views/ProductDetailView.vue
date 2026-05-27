<template>
  <div v-if="product" style="max-width:600px;margin:0 auto">
    <button @click="$router.back()" style="margin-bottom:1rem;padding:0.5rem 1rem;cursor:pointer">← Retour</button>
    <img v-if="product.lienImage" :src="product.lienImage" style="width:100%;height:300px;object-fit:cover;border-radius:8px" />
    <h1>{{ product.name }}</h1>
    <p>{{ product.description }}</p>
    <p style="font-size:1.5rem;font-weight:bold;color:#2c3e50">{{ product.price }} €</p>
    <p>Stock disponible : {{ product.stockQuantity }}</p>
    <div v-if="auth.isAuthenticated" style="margin-top:1rem;display:flex;gap:1rem;align-items:center">
      <input v-model.number="quantite" type="number" min="1" :max="product.stockQuantity"
        style="padding:0.5rem;width:80px;border:1px solid #ccc;border-radius:4px" />
      <button @click="commander"
        style="padding:0.7rem 1.5rem;background:#27ae60;color:white;border:none;border-radius:4px;cursor:pointer">
        Commander
      </button>
    </div>
    <p v-else><router-link to="/login">Connectez-vous</router-link> pour commander</p>
    <div v-if="message" style="margin-top:1rem;color:green">{{ message }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../services/api'
const route = useRoute()
const auth = useAuthStore()
const product = ref(null)
const quantite = ref(1)
const message = ref('')

onMounted(async () => {
  const res = await api.get('/api/products/' + route.params.id)
  product.value = res.data
})

const commander = async () => {
  try {
    await api.post('/api/orders', { productId: product.value.id, quantite: quantite.value })
    message.value = '✅ Commande passée avec succès !'
  } catch (e) {
    message.value = '❌ Erreur lors de la commande'
  }
}
</script>
