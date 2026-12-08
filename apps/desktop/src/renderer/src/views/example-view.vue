<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ExampleRequest, ExampleResult } from '@neowo/contracts';
import { messages } from '@neowo/i18n';
import { useLocale } from '../workbench/use-locale';
import { RequestResult } from '@neowo/ui';

const { locale } = useLocale();
const text = computed(() => messages[locale.value]);
const result = ref<ExampleResult>();
const pending = ref(false);
const status = computed(() => (result.value && 'status' in result.value ? result.value.status : undefined));
const body = computed(() => (result.value?.ok ? result.value.body : undefined));
const error = computed(() => {
    if (!result.value || result.value.ok) {
        return undefined;
    }
    switch (result.value.code) {
        case 'http':
            return text.value.httpError;
        case 'unavailable':
            return text.value.unavailable;
        default:
            return text.value.requestError;
    }
});

async function send(kind: ExampleRequest['kind']) {
    pending.value = true;
    result.value = undefined;
    try {
        result.value = await window.neowo.runExample({ kind });
    } catch {
        result.value = { ok: false, code: 'unavailable' };
    } finally {
        pending.value = false;
    }
}
</script>

<template>
    <section class="page-panel">
        <h2>{{ text.example }}</h2>
        <div class="actions">
            <button :disabled="pending" @click="send('success')">{{ text.success }}</button>
            <button :disabled="pending" @click="send('failure')">{{ text.failure }}</button>
        </div>
        <p role="status">{{ pending ? text.pending : '' }}</p>
        <RequestResult v-if="result" :label="text.response" :status="status" :body="body" :error="error" />
    </section>
</template>
