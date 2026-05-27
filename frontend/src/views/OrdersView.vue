<template>
  <div>
    <h1>Mes commandes</h1>
    <div v-if="orders.length === 0" style="color:#666">Aucune commande pour l'instant.</div>
    <table v-else style="width:100%;border-collapse:collapse">
      <thead>
        <tr style="background:#2c3e50;color:white">
          <th style="padding:0.7rem">ID</th>
          <th style="padding:0.7rem">Produit</th>
          <th style="padding:0.7rem">Quantité</th>
          <th style="padding:0.7rem">Total</th>
          <th style="padding:0.7rem">Statut</th>
          <th style="padding:0.7rem">Date</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="o in orders" :key="o.id" style="border-bottom:1px solid #ddd;text-align:center">
          <td style="padding:0.7rem">{{ o.id }}</td>
          <td style="padding:0.7rem">{{ o.produit?.name }}</td>
          <td style="padding:0.7rem">{{ o.quantite }}</td>
          <td style="padding:0.7rem">{{ o.totalAmount }} €</td>
          <td style="padding:0.7rem">
            <span :style="statusStyle(o.status)">{{ o.status }}</span>
          </td>
          <td style="padding:0.7rem">{{ new Date(o.orderDate).toLocaleDateString() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
const orders = ref([])
onMounted(async () => {
  const res = await api.get('/api/orders/my-orders')
  orders.value = res.data
})
const statusStyle = (s) => ({
  padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem',
  background: s==='DELIVERED'?'#27ae60':s==='SHIPPED'?'#3498db':s==='PROCESSING'?'#f39c12':'#95a5a6',
  color: 'white'
})
</script>
