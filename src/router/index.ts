import { createRouter, createWebHistory } from 'vue-router'
import SimpleForm from '@/views/SimpleForm.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/form' },
    { path: '/form', component: SimpleForm },
  ],
})
