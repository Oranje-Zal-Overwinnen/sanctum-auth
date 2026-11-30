<script setup lang="ts">
import { computed } from 'vue';
import { getErrorByProperty } from '@/services/error';

const props = defineProps<{ name: string }>();

const errors = computed(() => getErrorByProperty(props.name).value ?? []);
</script>

<template>
    <p v-for="error in errors" :key="error">{{ error }}</p>
</template>
