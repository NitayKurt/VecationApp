<template>
  <form @submit.prevent="submit" style="margin-bottom:16px">
    <div>
      <label>Start Date</label>
      <input type="date" v-model="start_date" required />
    </div>
    <div>
      <label>End Date</label>
      <input type="date" v-model="end_date" required />
    </div>
    <div>
      <label>Reason</label>
      <textarea v-model="reason"></textarea>
    </div>
    <div style="margin-top:8px">
      <button type="submit">Submit Request</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';

const start_date = ref('');
const end_date = ref('');
const reason = ref('');
const router = useRouter();

async function submit() {
  if (!start_date.value || !end_date.value) return alert('Dates required');
  try {
    await api.post('/vacations', { start_date: start_date.value, end_date: end_date.value, reason: reason.value });
    alert('Submitted');
    // reload to requester list
    router.go(0);
  } catch (err) {
    alert('Submit failed');
  }
}
</script>
