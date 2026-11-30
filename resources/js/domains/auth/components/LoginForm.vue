<script setup lang="ts">
import { reactive } from 'vue';
import FormError from '@/components/FormError.vue';
import type { LoginCredentials } from '@/domains/auth/types';

defineProps<{ loading?: boolean }>();

const emit = defineEmits<{ submit: [credentials: LoginCredentials] }>();

const form = reactive<LoginCredentials>({
    email: '',
    password: '',
});

const submit = () => emit('submit', { ...form });

const fillTestAccount = () => {
    form.email = 'admin@example.com';
    form.password = 'password';
};
</script>

<template>
    <form novalidate @submit.prevent="submit">
        <p>
            <label for="email">E-mailadres</label>
            <input
                id="email"
                v-model.trim="form.email"
                type="email"
                name="email"
                autocomplete="username"
                placeholder="admin@example.com"
                required
            >
            <FormError name="email" />
        </p>

        <p>
            <label for="password">Wachtwoord</label>
            <input
                id="password"
                v-model="form.password"
                type="password"
                name="password"
                autocomplete="current-password"
                required
            >
            <FormError name="password" />
        </p>

        <p>
            <button type="submit" :disabled="loading">
                {{ loading ? 'Bezig met inloggen…' : 'Inloggen' }}
            </button>
        </p>
    </form>

    <section>
        <h3>Testaccount</h3>
        <p>E-mail: <code>admin@example.com</code></p>
        <p>Wachtwoord: <code>password</code></p>
        <p>
            <button type="button" @click="fillTestAccount">
                Vul testaccount in
            </button>
        </p>
    </section>
</template>
