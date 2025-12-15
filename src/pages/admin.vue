<script setup>
  import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <div class="flex w-full h-full">
    <div class="sidebar w-[250px] border-2 border-slate-200 p-[5px] flex flex-col gap-[30px]">
        <div class="w-full h-[100px] hover:bg-slate-400 cursor-pointer bg-slate-300 rounded flex items-center justify-center text-white font-bold">
            ECOM
        </div>

        <div class="flex flex-col w-full gap-3">
            <div class="w-[240px] h-[50px]">
                <router-link to="/admin/produits" class="w-full h-full rounded block text-start content-center pl-3">produits</router-link>
            </div>
            <div class="w-full h-[50px]">
                <router-link to="/admin/commandes" class="w-full h-full rounded block text-start content-center pl-3">commandes</router-link>
            </div>
            <div class="w-full h-[50px]">
                <router-link to="/admin/utilisateurs" class="w-full h-full rounded block text-start content-center pl-3">utilisateurs</router-link>
            </div>
        </div>
    </div>
    <div class="container p-3">
        Admin
      <RouterView />
    </div>
  </div>
</template>

<style scoped>

</style>
