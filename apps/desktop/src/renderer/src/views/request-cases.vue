<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { checkResponse } from '@neowo/core';
import ActionButton from '../ui/action-button.vue';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';
import type { RequestCase } from '../workbench/store';

const props = defineProps<{ status: number; contains: string }>();
const emit = defineEmits<{ apply: [entry: RequestCase] }>();
const workbench = useWorkbench();
const { text } = useLocale();
const cases = computed(() => workbench.requestCases[workbench.selectedId] ?? []);
const name = ref('');
const invalid = ref(false);
const unavailable = ref(false);
const outcomes = ref<Record<string, 'passed' | 'failed' | 'inconclusive'>>({});
const rows = computed(() => cases.value.map((entry) => ({ ...entry, outcome: outcomes.value[entry.id] })));
let revision = 0;

watch(
    () => workbench.selectedId,
    () => {
        revision += 1;
        name.value = '';
        invalid.value = false;
        unavailable.value = false;
        outcomes.value = {};
    }
);

function save() {
    invalid.value = !workbench.addCase(workbench.selectedId, name.value, props.status, props.contains);
    if (!invalid.value) name.value = '';
}

async function run() {
    const draft = workbench.selected;
    if (!draft || !cases.value.length || workbench.sending) return;
    const operation = revision;
    const checks = [...cases.value];
    unavailable.value = false;
    outcomes.value = {};
    await workbench.send(draft);
    if (revision !== operation) return;
    const result = workbench.results[draft.id];
    if (!result?.ok) {
        unavailable.value = true;
        return;
    }
    for (const entry of checks) {
        const check = checkResponse(result, entry.status, entry.contains);
        outcomes.value[entry.id] =
            !check.status || check.body === false
                ? 'failed'
                : entry.contains && check.body === undefined
                  ? 'inconclusive'
                  : 'passed';
    }
}
</script>

<template>
    <section class="request-cases">
        <div class="design-heading">
            <h2>{{ text.cases }}</h2>
            <ActionButton :disabled="!cases.length || workbench.sending" @click="run">
                <i class="icon-ui i-lucide-play" aria-hidden="true" />
                {{ text.runCases }}
            </ActionButton>
        </div>
        <p class="text-sm text-muted-foreground">{{ text.casesHint }}</p>
        <form class="settings-form" @submit.prevent="save">
            <label class="form-field">
                {{ text.caseName }}
                <input v-model="name" maxlength="120" required @input="invalid = false" />
            </label>
            <ActionButton type="submit" :disabled="cases.length >= 20">{{ text.saveCase }}</ActionButton>
        </form>
        <p v-if="invalid" class="error-message" role="alert">{{ text.invalidCase }}</p>
        <p v-if="unavailable" class="error-message" role="status">{{ text.unavailable }}</p>
        <div v-if="cases.length" class="report-card" aria-live="polite">
            <div v-for="entry in rows" :key="entry.id" class="report-row">
                <ActionButton variant="ghost" :title="text.applyCase" @click="emit('apply', entry)">
                    <span class="truncate">{{ entry.name }}</span>
                </ActionButton>
                <span class="text-muted-foreground">HTTP {{ entry.status }}</span>
                <span
                    v-if="entry.outcome"
                    class="status-chip"
                    :data-success="entry.outcome === 'inconclusive' ? undefined : entry.outcome === 'passed'"
                >
                    {{ text[entry.outcome] }}
                </span>
                <ActionButton
                    variant="ghost"
                    :aria-label="`${text.removeCase} ${entry.name}`"
                    :disabled="workbench.sending"
                    @click="workbench.removeCase(workbench.selectedId, entry.id)"
                >
                    <i class="icon-ui i-lucide-trash-2" aria-hidden="true" />
                </ActionButton>
            </div>
        </div>
    </section>
</template>
