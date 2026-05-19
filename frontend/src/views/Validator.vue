<template>
  <div class="container">
    <div class="card">
      <div class="header"><h2>Validator Dashboard</h2></div>
      <div style="margin-bottom:12px">
      <label>Filter:</label>
      <select v-model="status" @change="load">
        <option value="">All</option>
        <option>Pending</option>
        <option>Approved</option>
        <option>Rejected</option>
      </select>
    </div>
    <table border="1" cellpadding="8" cellspacing="0" style="width:100%">
      <thead><tr><th>User</th><th>Dates</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        <tr v-for="v in items" :key="v.id">
          <td>{{ v.user.name }} ({{ v.user.email }})</td>
          <td>{{ v.start_date }} → {{ v.end_date }}</td>
          <td>{{ v.reason }}</td>
          <td>{{ v.status }}</td>
          <td>
            <button @click="approve(v.id)" :disabled="v.status!=='Pending'">Approve</button>
            <button @click="rejectPrompt(v.id)" :disabled="v.status!=='Pending'">Reject</button>
          </td>
        </tr>
      </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from '../services/api';

const items = ref<any[]>([]);
const status = ref('');

async function load() {
  try {
    const res = await api.get('/vacations', { params: status.value ? { status: status.value } : {} });
    items.value = res.data;
  } catch (err) {
    console.error(err);
  }
}

async function approve(id: string) {
  await api.post(`/vacations/${id}/approve`);
  load();
}

async function rejectPrompt(id: string) {
  const comment = prompt('Rejection comment (required):');
  if (!comment) return alert('Comment required');
  await api.post(`/vacations/${id}/reject`, { comment });
  load();
}

onMounted(load);
</script>
