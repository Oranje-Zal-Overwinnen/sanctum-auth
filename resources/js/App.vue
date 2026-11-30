<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>

<template>
    <header>
        <h1>Sanctum SPA</h1>
        <p>Laravel · Vue 3 · Axios</p>
    </header>

    <main>
        <RouterView />
    </main>

    <footer>
        <p>
            Cookie-gebaseerde SPA-authenticatie · CSRF via
            <code>/sanctum/csrf-cookie</code>
        </p>
    </footer>
</template>
