<script setup lang="ts">
import { useRouter } from 'vue-router';
import ErrorMessage from '@/components/ErrorMessage.vue';
import { authStore } from '@/domains/auth/store';
import type { LoginCredentials } from '@/domains/auth/types';
import LoginForm from '../components/LoginForm.vue';

const router = useRouter();
const loading = authStore.getters.loading;

const handleSubmit = async (credentials: LoginCredentials) => {
    if (await authStore.actions.login(credentials)) {
        await router.push({ name: 'auth.dashboard' });
    }
};
</script>

<template>
    <section>
        <h2>Inloggen</h2>
        <p>
            Log in met het admin-account en test daarna de beveiligde
            <code>/api/me</code>-route.
        </p>

        <ErrorMessage />

        <LoginForm :loading="loading" @submit="handleSubmit" />
    </section>
</template>
