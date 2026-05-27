<template>
  <div>
    <h1>Catalogue produits</h1>
    <div style="display:flex;gap:1rem;margin-bottom:1rem">
      <input v-model="search" placeholder="Rechercher..." @input="fetchProducts"
        style="padding:0.5rem;border:1px solid #ccc;border-radius:4px;flex:1" />
    </div>
    <div v-if="loading">Chargement...</div>
    <div v-else style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1rem">
      <div v-for="p in products" :key="p.id"
        style="border:1px solid #ddd;border-radius:8px;padding:1rem;cursor:pointer"
        @click="$router.push('/products/'+p.id)">
        <img v-if="p.lienImage" :src="p.lienImage" style="width:100%;height:150px;object-fit:cover;border-radius:4px" />
        <h3>{{ p.name }}</h3>
        <p style="color:#666;font-size:0.9rem">{{ p.description }}</p>
        <p style="font-weight:bold;color:#2c3e50">{{ p.price }} €</p>
        <p style="font-size:0.8rem;color:#999">Stock: {{ p.stockQuantity }}</p>
      </div>
    </div>
    <div style="margin-top:1rem;display:flex;gap:0.5rem;justify-content:center">
      <button :disabled="page===0" @click="page--;fetchProducts()"
        style="padding:0.5rem 1rem;cursor:pointer">◀ Précédent</button>
      <span style="padding:0.5rem">Page {{ page+1 }} / {{ totalPages }}</span>
      <button :disabled="page>=totalPages-1" @click="page++;fetchProducts()"
        style="padding:0.5rem 1rem;cursor:pointer">Suivant ▶</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
const products = ref([])
const search = ref('')
const page = ref(0)
const totalPages = ref(1)
const loading = ref(false)

const fetchProducts = async () => {
  loading.value = true
  try {
    const params = { page: page.value, size: 9 }
    if (search.value) params.name = search.value
    const url = search.value ? '/api/products/search' : '/api/products'
    const res = await api.get(url, { params })
    products.value = res.data.content
    totalPages.value = res.data.totalPages || 1
  } catch (e) { console.error(e) }
  loading.value = false
}
onMounted(fetchProducts)
</script>
