<script setup lang="ts">
defineProps<{ label: string; status?: number | undefined; body?: string | undefined; error?: string | undefined }>();
</script>

<template>
    <section aria-live="polite" :aria-label="label">
        <h2>{{ label }}</h2>
        <p v-if="status !== undefined">
            <code>HTTP {{ status }}</code>
        </p>
        <p v-if="error">{{ error }}</p>
        <pre v-if="body">{{ body }}</pre>
    </section>
</template>
