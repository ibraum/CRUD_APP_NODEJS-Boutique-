<script setup>
  import { onMounted, ref } from 'vue'
  import { RouterView, RouterLink } from 'vue-router'
  
  const users = ref([])

  const getUsers = async () => {
    const response = await fetch('http://localhost:3000/utilisateurs', {
        method: "GET",
        headers: {
            "Origin": "http://localhost:5173",
            "content-type": "Application/json"
        }
    })

    users.value = await response.json()
    console.log(response)
  }

  onMounted(() => {
    getUsers()
  })
</script>

<template>
  <div>
    <div class="container flex flex-col gap-[25px]">
      <div class="flex w-full justify-between">
        <div class="text-2xl text-slate-400">UTILISATEURS</div>
        <div class="flex justify-end gap-2">
            <router-link to="/admin/utilisateurs/add" class="block py-1 px-2 bg-blue-200 rounded">Ajouter</router-link>
        </div>
      </div>
      <div class="flex flex-wrap gap-3">
        <div v-for="user in users" :key="user._id" class="grow w-[200px] h-[200px] shadow-xs border border-slate-300 rounded">
            <div class="w-full p-2 bg-slate-100">{{ user.email }}</div>
            <div class="w-full h-[65%] flex items-center justify-center">{{ user.nom }}</div>
            <div class="flex justify-end px-3">
                <div v-if="user.role === 'client'" class="px-2 rounded bg-red-200">Client</div>
                <div v-else class="px-2 rounded bg-green-200">Vendeur</div>
            </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
