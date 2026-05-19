<template>
  <div class="container">
    <div class="card" style="max-width:420px;margin:40px auto">
      <div class="header"><h2>Login</h2></div>
    <form @submit.prevent="handleLogin">
      <div>
        <label>Email</label>
        <input v-model="email" />
      </div>
      <div>
        <label>Password</label>
        <input type="password" v-model="password" />
      </div>
      <div style="margin-top:12px">
        <button type="submit">Login</button>
      </div>
    </form>
    <p style="margin-top:16px">Seeded users: alice@example.com / password (Requester), bob@example.com / password (Validator)</p>
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';

const email = ref('alice@example.com');
const password = ref('password');
const router = useRouter();

async function handleLogin() {
  try {
    const res = await api.post('/auth/login', { email: email.value, password: password.value });
    const token = res.data.token;
    const user = res.data.user;
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    if (user.role === 'Requester') router.push('/requester');
    else router.push('/validator');
  } catch (err) {
    alert('Login failed');
  }
}
</script>
