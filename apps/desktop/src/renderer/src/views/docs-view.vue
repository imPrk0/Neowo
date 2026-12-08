<script setup lang="ts">
import { computed, ref } from 'vue';
import { documentationSchema } from '@neowo/contracts';
import ActionButton from '../ui/action-button.vue';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';
import { getDocumentationPath } from '../workbench/environment';

const workbench = useWorkbench();
const { locale, text } = useLocale();
const collectionId = ref(workbench.selectedCollection?.id ?? workbench.collections[0]?.id);
const collection = computed(() => workbench.collections.find(({ id }) => id === collectionId.value));
const state = ref<'saved' | 'error'>();
const pending = ref(false);
const entries = computed(() =>
    (collection.value?.requests ?? []).flatMap(({ id, name, method, description, url }) => {
        const path = getDocumentationPath(url);
        const responses =
            workbench.responseExamples[id]?.map(({ name, status, contentType, body }) => ({
                name,
                status,
                contentType,
                body
            })) ?? [];
        return path && name.trim() ? [{ id, name, method, description, path, responses }] : [];
    })
);

async function exportHtml() {
    const payload = documentationSchema.safeParse({
        locale: locale.value,
        title: collection.value?.name,
        entries: entries.value.map(({ name, method, description, path, responses }) => ({
            name,
            method,
            description,
            path,
            responses
        }))
    });
    if (!payload.success) {
        state.value = 'error';
        return;
    }
    state.value = undefined;
    pending.value = true;
    try {
        const result = await window.neowo.saveDocs(payload.data);
        if (result.ok) state.value = 'saved';
        else if (result.code !== 'cancelled') state.value = 'error';
    } catch {
        state.value = 'error';
    } finally {
        pending.value = false;
    }
}
</script>

<template>
    <section class="page-panel">
        <div class="section-heading">
            <span class="empty-icon"><i class="icon-ui i-lucide-book-open" aria-hidden="true" /></span>
            <div>
                <h1>{{ text.docs }}</h1>
                <p>{{ text.docsHint }}</p>
            </div>
        </div>
        <div class="docs-controls">
            <label class="form-field">
                {{ text.selectCollection }}
                <select v-model="collectionId" @change="state = undefined">
                    <option v-for="item in workbench.collections" :key="item.id" :value="item.id">
                        {{ item.name }}
                    </option>
                </select>
            </label>
            <ActionButton variant="primary" :disabled="!entries.length || pending" @click="exportHtml">
                <i class="icon-ui i-lucide-download" aria-hidden="true" />
                {{ text.exportHtml }}
            </ActionButton>
        </div>
        <p v-if="state" role="status" :class="{ 'error-message': state === 'error' }">
            {{ state === 'saved' ? text.exported : text.unavailable }}
        </p>
        <p v-if="!entries.length" class="text-muted-foreground">{{ text.docsEmpty }}</p>
        <div v-else class="report-card">
            <article v-for="entry in entries" :key="entry.id" class="document-endpoint">
                <h2>{{ entry.name }}</h2>
                <div class="selected-target">
                    <span class="method-mark" :data-method="entry.method">{{ entry.method }}</span>
                    <code>{{ entry.path }}</code>
                </div>
                <p v-if="entry.description">{{ entry.description }}</p>
                <details v-for="(response, index) in entry.responses" :key="index" class="document-response">
                    <summary>
                        {{ response.name?.trim() || text.expectedResponse }} · HTTP {{ response.status }} ·
                        {{ response.contentType }}
                    </summary>
                    <pre v-if="response.body">{{ response.body }}</pre>
                </details>
            </article>
        </div>
    </section>
</template>
