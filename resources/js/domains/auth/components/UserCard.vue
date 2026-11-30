<script setup lang="ts">
import { computed } from 'vue';
import type { User } from '@/domains/auth/types';

const props = defineProps<{ user: User }>();

const initials = computed(() =>
    props.user.name
        .split(' ')
        .filter(Boolean)
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase(),
);

const memberSince = computed(() =>
    new Intl.DateTimeFormat('nl-NL', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(props.user.created_at)),
);
</script>

<template>
    <div>
        <p>{{ initials }}</p>
        <p>Ingelogd als</p>
        <h2>{{ user.name }}</h2>
        <p>{{ user.email }}</p>
        <p>Geauthenticeerd</p>
    </div>

    <dl>
        <dt>Gebruikers-ID</dt>
        <dd>#{{ user.id }}</dd>

        <dt>E-mailadres</dt>
        <dd>{{ user.email }}</dd>

        <dt>Lid sinds</dt>
        <dd>{{ memberSince }}</dd>

        <dt>Auth-flow</dt>
        <dd>Sessie → Sanctum</dd>
    </dl>
</template>
