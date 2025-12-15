<script setup>
  import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <div class="container gap-5">
      <div class="flex w-full justify-between">
        <div class="text-2xl text-slate-400">PRODUITS</div>
        <div class="flex justify-end gap-2">
            <router-link to="/admin/produits/add" class="block py-1 px-2 bg-blue-200 rounded">Ajouter</router-link>
        </div>
      </div>
      <div class="">

      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
