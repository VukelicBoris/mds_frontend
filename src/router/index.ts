import { createRouter, createWebHistory } from 'vue-router'
import UsersList from '../pages/UsersList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: UsersList },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
