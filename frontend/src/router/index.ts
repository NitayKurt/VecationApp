import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Requester from '../views/Requester.vue';
import Validator from '../views/Validator.vue';

const routes = [
  { path: '/', component: Login },
  { path: '/requester', component: Requester },
  { path: '/validator', component: Validator },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
