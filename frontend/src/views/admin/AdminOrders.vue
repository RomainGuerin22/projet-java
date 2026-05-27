<template>
  <div>
    <h1>🧾 Toutes les commandes</h1>
    <table style="width:100%;border-collapse:collapse">
      <thead>
        <tr style="background:#2c3e50;color:white">
          <th style="padding:0.7rem">ID</th>
          <th style="padding:0.7rem">Utilisateur</th>
          <th style="padding:0.7rem">Produit</th>
          <th style="padding:0.7rem">Qté</th>
          <th style="padding:0.7rem">Total</th>
          <th style="padding:0.7rem">Statut</th>
          <th style="padding:0.7rem">Date</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="o in orders" :key="o.id" style="border-bottom:1px solid #ddd;text-align:center">
          <td style="padding:0.7rem">{{ o.id }}</td>
          <td style="padding:0.7rem">{{ o.user?.username }}</td>
          <td style="padding:0.7rem">{{ o.produit?.name }}</td>
          <td style="padding:0.7rem">{{ o.quantite }}</td>
          <td style="padding:0.7rem">{{ o.totalAmount }} €</td>
          <td style="padding:0.7rem">
            <select v-model="o.status" @change="updateStatus(o)"
              style="padding:0.3rem;border:1px solid #ccc;border-radius:4px">
              <option>PENDING</option>
              <option>PROCESSING</option>
              <option>SHIPPED</option>
              <option>DELIVERED</option>
            </select>
          </td>
          <td style="padding:0.7rem">{{ new Date(o.orderDate).toLocaleDateString() }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/Api'
const orders = ref([])
onMounted(async () => {
  const res = await api.get('/api/orders/all')
  orders.value = res.data
})
const updateStatus = async (o) => {
  await api.put('/api/admin/orders/' + o.id + '/status', { status: o.status })
}
</script>