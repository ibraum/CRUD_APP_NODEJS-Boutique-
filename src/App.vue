<script setup>
  import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <div class="container">
    <RouterView />
  </div>
</template>

<style scoped>
  .container {
    width: 100%;
    min-height: 100vh;
    background-color: rgb(255, 255, 255);
  }
</style>
