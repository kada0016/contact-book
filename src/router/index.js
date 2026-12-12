import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/contact/:id',
    name: 'ContactDetails',
    component: () => import('../views/ContactDetails.vue')
  },
  {
    path: '/add',
    name: 'AddContact',
    component: () => import('../views/AddContact.vue')
  },
  {
    path: '/edit/:id',
    name: 'EditContact',
    component: () => import('../views/EditContact.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router