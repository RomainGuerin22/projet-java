<template>
  <div>
    <h1>🏠 Tableau de bord Admin</h1>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1rem;margin-bottom:2rem">
      <div style="background:#3498db;color:white;padding:1.5rem;border-radius:8px;text-align:center">
        <h2>{{ stats.products }}</h2><p>Produits</p>
      </div>
      <div style="background:#27ae60;color:white;padding:1.5rem;border-radius:8px;text-align:center">
        <h2>{{ stats.users }}</h2><p>Utilisateurs</p>
      </div>
      <div style="background:#e74c3c;color:white;padding:1.5rem;border-radius:8px;text-align:center">
        <h2>{{ stats.orders }}</h2><p>Commandes</p>
      </div>
      <div style="background:#f39c12;color:white;padding:1.5rem;border-radius:8px;text-align:center">
        <h2>{{ stats.revenue }} €</h2><p>Chiffre d'affaires</p>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1rem">
      <router-link to="/admin/products" style="background:#2c3e50;color:white;padding:1rem;border-radius:8px;text-decoration:none;text-align:center">
        📦 Gérer les produits
      </router-link>
      <router-link to="/admin/users" style="background:#2c3e50;color:white;padding:1rem;border-radius:8px;text-decoration:none;text-align:center">
        👥 Gérer les utilisateurs
      </router-link>
      <router-link to="/admin/orders" style="background:#2c3e50;color:white;padding:1rem;border-radius:8px;text-decoration:none;text-align:center">
        🧾 Voir les commandes
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'
const stats = ref({ products: 0, users: 0, orders: 0, revenue: 0 })

onMounted(async () => {
  try {
    const [products, users, orders] = await Promise.all([
      api.get('/api/products?size=1000'),
      api.get('/api/admin/users'),
      api.get('/api/orders/all')
    ])
    stats.value.products = products.data.totalElements || 0
    stats.value.users = users.data.length || 0
    stats.value.orders = orders.data.length || 0
    stats.value.revenue = orders.data.reduce((sum, o) => sum + o.totalAmount, 0).toFixed(2)
  } catch (e) { console.error(e) }
})
</script>
