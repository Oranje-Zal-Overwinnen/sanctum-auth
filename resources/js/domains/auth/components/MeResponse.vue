<script setup lang="ts">
import type { MeResult } from '@/domains/auth/types';

defineProps<{ result: MeResult | null }>();
</script>

<template>
    <section>
        <h2>API-response</h2>
        <p v-if="result">Status: {{ result.status }}</p>
        <p>
            <code>GET /api/me</code> · middleware
            <code>auth:sanctum</code>
        </p>

        <p v-if="!result">
            Nog geen request gedaan. Klik op <strong>Test /me</strong>.
        </p>

        <pre v-else>{{ result.body }}</pre>

        <p v-if="result">Ontvangen om {{ result.at }}</p>
    </section>
</template>
