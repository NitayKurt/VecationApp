<template>
  <div>
    <h3>Your Requests</h3>
    <ul>
      <li v-for="v in items" :key="v.id">
        <strong>{{ v.start_date }} → {{ v.end_date }}</strong> — <em>{{ v.status }}</em>
        <div v-if="v.reason">Reason: {{ v.reason }}</div>
        <div v-if="v.comments">Comments: {{ v.comments }}</div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import api from '../services/api';

const props = defineProps<{ userId: string }>();
const items = ref<any[]>([]);

async function load() {
  try {
    const res = await api.get('/vacations', { params: { userId: props.userId } });
    items.value = res.data;
  } catch (err) {
    console.error(err);
  }
}

onMounted(load);
</script>
