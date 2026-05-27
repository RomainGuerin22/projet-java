<template>
  <div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem">
      <h1>📦 Gestion des produits</h1>
      <button @click="showForm=true;resetForm()"
        style="padding:0.7rem 1.2rem;background:#27ae60;color:white;border:none;border-radius:4px;cursor:pointer">
        + Ajouter
      </button>
    </div>

    <div v-if="showForm" style="background:#f9f9f9;padding:1.5rem;border-radius:8px;margin-bottom:1rem;border:1px solid #ddd">
      <h3>{{ editId ? 'Modifier' : 'Ajouter' }} un produit</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
        <input v-model="form.name" placeholder="Nom" style="padding:0.5rem;border:1px solid #ccc;border-radius:4px" />
        <input v-model.number="form.price" type="number" placeholder="Prix" style="padding:0.5rem;border:1px solid #ccc;border-radius:4px" />
        <input v-model.number="form.stockQuantity" type="number" placeholder="Stock" style="padding:0.5rem;border:1px solid #ccc;border-radius:4px" />
        <input v-model="form.lienImage" placeholder="URL image" style="padding:0.5rem;border:1px solid #ccc;border-radius:4px" />
        <textarea v-model="form.description" placeholder="Description"
          style="padding:0.5rem;border:1px solid #ccc;border-radius:4px;grid-column:span 2;height:80px"></textarea>
      </div>
      <div style="margin-top:1rem;display:flex;gap:0.5rem">
        <button @click="saveProduct"
          style="padding:0.5rem 1rem;background:#2c3e50;color:white;border:none;border-radius:4px;cursor:pointer">
          {{ editId ? 'Modifier' : 'Créer' }}
        </button>
        <button @click="showForm=false"
          style="padding:0.5rem 1rem;background:#95a5a6;color:white;border:none;border-radius:4px;cursor:pointer">
          Annuler
        </button>
      </div>
    </div>

    <table style="width:100%;border-collapse:collapse">
      <thead>
        <tr style="background:#2c3e50;color:white">
          <th style="padding:0.7rem">ID</th>
          <th style="padding:0.7rem">Nom</th>
          <th style="padding:0.7rem">Prix</th>
          <th style="padding:0.7rem">Stock</th>
          <th style="padding:0.7rem">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in products" :key="p.id" style="border-bottom:1px solid #ddd;text-align:center">
          <td style="padding:0.7rem">{{ p.id }}</td>
          <td style="padding:0.7rem">{{ p.name }}</td>
          <td style="padding:0.7rem">{{ p.price }} €</td>
          <td style="padding:0.7rem">{{ p.stockQuantity }}</td>
          <td style="padding:0.7rem;display:flex;gap:0.5rem;justify-content:center">
            <button @click="editProduct(p)"
              style="padding:0.3rem 0.7rem;background:#3498db;color:white;border:none;border-radius:4px;cursor:pointer">✏️</button>
            <button @click="deleteProduct(p.id)"
              style="padding:0.3rem 0.7rem;background:#e74c3c;color:white;border:none;border-radius:4px;cursor:pointer">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'
const products = ref([])
const showForm = ref(false)
const editId = ref(null)
const form = ref({ name: '', description: '', price: 0, stockQuantity: 0, lienImage: '' })

const fetchProducts = async () => {
  const res = await api.get('/api/products?size=100')
  products.value = res.data.content
}
onMounted(fetchProducts)

const resetForm = () => {
  editId.value = null
  form.value = { name: '', description: '', price: 0, stockQuantity: 0, lienImage: '' }
}

const editProduct = (p) => {
  editId.value = p.id
  form.value = { name: p.name, description: p.description, price: p.price, stockQuantity: p.stockQuantity, lienImage: p.lienImage }
  showForm.value = true
}

const saveProduct = async () => {
  if (editId.value) {
    await api.put('/api/admin/products/' + editId.value, form.value)
  } else {
    await api.post('/api/admin/products', form.value)
  }
  showForm.value = false
  fetchProducts()
}

const deleteProduct = async (id) => {
  if (confirm('Supprimer ce produit ?')) {
    await api.delete('/api/admin/products/' + id)
    fetchProducts()
  }
}
</script>
