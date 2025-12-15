<script setup>
  import { reactive } from 'vue'
import { RouterView, RouterLink, useRouter } from 'vue-router'
  const user = reactive({
    nom: '',
    email:'',
    password:'',
    role:''
  })

  function createUserFunc() {
    if (user.nom === '' || user.email === '' || user.password === '' || user.role === '') {
        alert("Remplissez tous les champs")
    } else {
        createUser()
    }
  }

  async function createUser() {
    const response = await fetch('http://localhost:3000/utilisateurs', {
        method: "POST",
        headers: {
            "content-type": "Application/json"
        },
        body: user
    })

    useRouter().
  }
</script>

<template>
  <div>
    <div class="container gap-5">
      <div class="flex w-full justify-between">
        <div class="text-2xl text-slate-400">UTILISATEURS</div>
        <div class="flex justify-end gap-2">
            <router-link to="/admin/utilisateurs/" class="block py-1 px-2 bg-blue-200 rounded">Retour</router-link>
        </div>
      </div>
      <div class="flex items-center justify-center">
        <div class="login-page flex flex-col items-center justify-center gap-3">
            <div class="text-3xl">Créer un compte utilisateur</div>
                <form onsubmit="e.preventDefault();" class="flex flex-col gap-[10px]">
                    <div class="email flex flex-col items-start gap-2">
                        <input v-model="user.nom" placeholder="Nom" type="text" name="" id="" class="pl-2 focus:border-slate-400 focus:outline-slate-400 border border-slate-200 border-2 rounded w-[250px] h-[40px]">
                    </div>
                    <div class="email flex flex-col items-start gap-2">
                        <input v-model="user.email"  placeholder="Email" type="email" name="" id="" class="pl-2 focus:border-slate-400 focus:outline-slate-400 border border-slate-200 border-2 rounded w-[250px] h-[40px]">
                    </div>
                    <div class="password flex flex-col items-start gap-2">
                        <input v-model="user.password"  placeholder="Mot de passe" type="password" name="" id="" class="pl-2 focus:border-slate-400 focus:outline-slate-400 border border-slate-200 border-2 rounded w-[250px] h-[40px]">
                    </div>
                    <div class="password flex flex-col items-start gap-2">
                        <select  v-model="user.role"  name="" id="" class="pl-2 focus:border-slate-400 focus:outline-slate-400 border border-slate-200 border-2 rounded w-[250px] h-[40px]">
                            <option value="vendeur">Vendeur</option>
                            <option value="client">Client</option>
                        </select>
                    </div>

                    <div class="submit">
                        <button type="submit" @click="createUserFunc()" class="w-full h-[40px] bg-slate-300 rounded cursor-pointer hover:bg-slate-400">Créer un compte</button>
                    </div>
                </form>
            </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
