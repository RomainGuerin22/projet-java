import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/Auth.js'

const routes = [
  { path: '/', component: () => import('../views/HomeView.vue') },
  { path: '/login', component: () => import('../views/LoginView.vue') },
  { path: '/register', component: () => import('../views/RegisterView.vue') },
  { path: '/products/:id', component: () => import('../views/ProductDetailView.vue') },
  {
    path: '/profile',
    component: () => import('../views/ProfileView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/orders',
    component: () => import('../views/OrdersView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin',
    component: () => import('../views/admin/AdminDashboard.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/products',
    component: () => import('../views/admin/AdminProducts.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/users',
    component: () => import('../views/admin/AdminUsers.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/orders',
    component: () => import('../views/admin/AdminOrders.vue'),
    meta: { requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const auth = useAuthStore()
  if (to.meta.requiresAdmin && !auth.isAdmin) {
    next('/login')
  } else if (to.meta.requiresAuth && !auth.isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})

export default router