import { defineStore } from 'pinia'
import api from '../services/Api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: JSON.parse(localStorage.getItem('user') || 'null')
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'ADMIN',
    isUser: (state) => state.user?.role === 'USER' || state.user?.role === 'ADMIN'
  },

  actions: {
    async register(username, email, password) {
      const response = await api.post('/api/auth/register', { username, email, password })
      this.setAuth(response.data)
    },

    async login(username, password) {
      const response = await api.post('/api/auth/login', { username, password })
      this.setAuth(response.data)
    },

    setAuth(data) {
      this.token = data.token
      this.user = { username: data.username, role: data.role }
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(this.user))
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }
})