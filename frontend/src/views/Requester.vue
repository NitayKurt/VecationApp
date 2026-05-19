<template>
  <div class="container">
    <div class="card">
      <div class="header"><h2>Requester</h2></div>
      <VacationForm @submitted="reload" />
      <VacationList :userId="user.id" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import VacationForm from '../components/VacationForm.vue';
import VacationList from '../components/VacationList.vue';

const user = JSON.parse(localStorage.getItem('user') || '{}');
function reload() {
  // trivial: child components handle their own refresh via events or local storage
}
</script>
