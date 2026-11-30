<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import ErrorMessage from '@/components/ErrorMessage.vue';
import { authStore } from '@/domains/auth/store';
import type { MeResult } from '@/domains/auth/types';
import MeResponse from '../components/MeResponse.vue';
import UserCard from '../components/UserCard.vue';

const router = useRouter();
const user = authStore.getters.user;
const loading = authStore.getters.loading;

const meResult = ref<MeResult | null>(null);
const checking = ref(false);

const now = () =>
    new Intl.DateTimeFormat('nl-NL', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).format(new Date());

const requestMe = async () => {
    checking.value = true;

    try {
        const data = await authStore.actions.fetchMe();

        if (data) {
            meResult.value = {
                ok: true,
                status: 200,
                at: now(),
                body: JSON.stringify({ data }, null, 2),
            };

            return;
        }

        meResult.value = {
            ok: false,
            status: 401,
            at: now(),
            body: JSON.stringify({ message: 'Unauthenticated.' }, null, 2),
        };
    } finally {
        checking.value = false;
    }
};

const handleLogout = async () => {
    await authStore.actions.logout();
    meResult.value = null;
    await router.push({ name: 'auth.login' });
};
</script>

<template>
    <ErrorMessage />

    <section v-if="user">
        <UserCard :user="user" />

        <p>
            <button type="button" :disabled="checking" @click="requestMe">
                {{ checking ? 'Bezig…' : 'Test /me' }}
            </button>

            <button type="button" :disabled="loading" @click="handleLogout">
                Uitloggen
            </button>
        </p>
    </section>

    <section v-else>
        <h2>Sessie verlopen</h2>
        <p>
            Je bent niet meer ingelogd. Log opnieuw in om de beveiligde route te
            gebruiken.
        </p>
        <RouterLink :to="{ name: 'auth.login' }">Naar inloggen</RouterLink>
    </section>

    <MeResponse :result="meResult" />
</template>
