<script setup>
    
</script>

<template>
    <div class="login-page flex flex-col items-center justify-center gap-3">
        <div class="text-3xl">Se connecter</div>
        <form action.submit="" class="flex flex-col gap-[20px]">
            <div class="email flex flex-col items-start gap-2">
                <label for="">Email</label>
                <input type="email" name="" id="" class="focus:border-slate-400 focus:outline-slate-400 border border-slate-200 border-2 rounded w-[250px] h-[40px]">
            </div>
            <div class="password flex flex-col items-start gap-2">
                <label for="">Password</label>
                <input type="password" name="" id="" class="focus:border-slate-400 focus:outline-slate-400 border border-slate-200 border-2 rounded w-[250px] h-[40px]">
            </div>

            <div class="submit">
                <button type="submit" class="w-full h-[40px] bg-slate-300 rounded cursor-pointer hover:bg-slate-400">Se connecter</button>
            </div>
        </form>
    </div>
</template>

<style scoped>
    .login-page {
        width: 100%;
        height: 100%;
        backdrop-filter: blur(5px);
        box-shadow: 0 0 10px 1px rgba(0, 0, 0, 0.1);
    }
</style>