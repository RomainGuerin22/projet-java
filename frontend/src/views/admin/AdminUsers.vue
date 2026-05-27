<template>
  <div>
    <h1>👥 Gestion des utilisateurs</h1>
    <table style="width:100%;border-collapse:collapse">
      <thead>
        <tr style="background:#2c3e50;color:white">
          <th style="padding:0.7rem">ID</th>
          <th style="padding:0.7rem">Username</th>
          <th style="padding:0.7rem">Email</th>
          <th style="padding:0.7rem">Rôle</th>
          <th style="padding:0.7rem">Actif</th>
          <th style="padding:0.7rem">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="u in users" :key="u.id" style="border-bottom:1px solid #ddd;text-align:center">
          <td style="padding:0.7rem">{{ u.id }}</td>
          <td style="padding:0.7rem">{{ u.username }}</td>
          <td style="padding:0.7rem">{{ u.email }}</td>
          <td style="padding:0.7rem">
            <select v-model="u.role" @change="updateUser(u)"
              style="padding:0.3rem;border:1px solid #ccc;border-radius:4px">
              <option>USER</option>
              <option>ADMIN</option>
            </select>
          </td>
          <td style="padding:0.7rem">
            <input type="checkbox" v-model="u.enabled" @change="updateUser(u)" />
          </td>
          <td style="padding:0.7rem">
            <button @click="updateUser(u)"
              style="padding:0.3rem 0.7rem;background:#27ae60;color:white;border:none;border-radius:4px;cursor:pointer">
              💾 Sauvegarder
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../../services/api'
const users = ref([])
onMounted(async () => {
  const res = await api.get('/api/admin/users')
  users.value = res.data
})
const updateUser = async (u) => {
  await api.put('/api/admin/users/' + u.id, { role: u.role, enabled: u.enabled, email: u.email, username: u.username })
}
</script>
