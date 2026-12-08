<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { loadRequestSchema } from '@neowo/contracts';
import type { LoadResult } from '@neowo/contracts';
import { checkResponse } from '@neowo/core';
import ActionButton from '../ui/action-button.vue';
import RequestCases from './request-cases.vue';
import type { RequestCase } from '../workbench/store';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';

const props = defineProps<{ mode: 'tests' | 'load'; embedded?: boolean }>();
const workbench = useWorkbench();
const { text } = useLocale();
const designedStatus = computed(() => workbench.responseExamples[workbench.selectedId]?.[0]?.status);
const status = ref(designedStatus.value ?? 200);
const contains = ref('');
const count = ref(10);
const concurrency = ref(2);
const pending = ref(false);
const error = ref(false);
const assertions = ref<{ status: boolean; body?: boolean; bodyChecked: boolean; actual: number }>();
const loadResult = ref<Extract<LoadResult, { ok: true }>>();
let revision = 0;

watch([() => props.mode, () => workbench.selectedId], () => {
    revision += 1;
    status.value = designedStatus.value ?? 200;
    error.value = false;
    assertions.value = undefined;
    loadResult.value = undefined;
});

function applyCase(entry: RequestCase) {
    status.value = entry.status;
    contains.value = entry.contains;
    assertions.value = undefined;
}

async function run() {
    const draft = workbench.selected;
    if (!draft || pending.value) return;
    const operation = revision;
    const mode = props.mode;
    const expected = status.value;
    const substring = contains.value;
    pending.value = true;
    error.value = false;
    assertions.value = undefined;
    loadResult.value = undefined;
    try {
        if (mode === 'load') {
            const parsed = loadRequestSchema.safeParse({
                request: workbench.compileRequest(draft),
                count: count.value,
                concurrency: concurrency.value
            });
            if (!parsed.success) {
                error.value = true;
                return;
            }
            const result = await window.neowo.runLoad(parsed.data);
            if (operation !== revision) return;
            if (result.ok) loadResult.value = result;
            else error.value = true;
        } else {
            await workbench.send(draft);
            if (operation !== revision) return;
            const result = workbench.results[draft.id];
            if (result?.ok) {
                const checked = checkResponse(result, expected, substring);
                assertions.value = {
                    status: checked.status,
                    ...(checked.body === undefined ? {} : { body: checked.body }),
                    bodyChecked: !!substring,
                    actual: result.status
                };
            } else error.value = true;
        }
    } catch {
        if (operation === revision) error.value = true;
    } finally {
        pending.value = false;
    }
}
</script>

<template>
    <section :class="embedded ? 'embedded-assertions' : 'page-panel'">
        <h2 v-if="embedded">{{ text.assertions }}</h2>
        <div v-else class="section-heading">
            <span class="empty-icon">
                <i
                    class="icon-ui"
                    :class="mode === 'tests' ? 'i-lucide-circle-check' : 'i-lucide-activity'"
                    aria-hidden="true"
                />
            </span>
            <div>
                <h1>{{ text[mode] }}</h1>
                <p>{{ mode === 'load' ? text.loadHint : workbench.selected?.name }}</p>
            </div>
        </div>
        <p v-if="!workbench.selected" class="text-muted-foreground">{{ text.chooseRequest }}</p>
        <template v-else>
            <p v-if="mode === 'load'" class="selected-target">
                <span class="method-mark" :data-method="workbench.selected.method">
                    {{ workbench.selected.method }}
                </span>
                {{ workbench.selected.name }}
            </p>
            <form class="settings-form" @submit.prevent="run">
                <template v-if="mode === 'tests'">
                    <label class="form-field">
                        {{ text.expectedStatus }}
                        <input v-model.number="status" type="number" min="100" max="599" required />
                    </label>
                    <ActionButton
                        v-if="designedStatus !== undefined && designedStatus !== status"
                        @click="status = designedStatus"
                    >
                        {{ text.useDesignedStatus }}
                    </ActionButton>
                    <label class="form-field">
                        {{ text.bodyContains }}
                        <input v-model="contains" maxlength="4096" />
                    </label>
                </template>
                <template v-else>
                    <label class="form-field">
                        {{ text.count }}
                        <input v-model.number="count" type="number" min="1" max="40" required />
                    </label>
                    <label class="form-field">
                        {{ text.concurrency }}
                        <input v-model.number="concurrency" type="number" min="1" max="4" required />
                    </label>
                </template>
                <ActionButton variant="primary" type="submit" :disabled="pending || workbench.sending">
                    <i class="icon-ui i-lucide-play" aria-hidden="true" />
                    {{ pending ? text.running : mode === 'tests' ? text.runTests : text.runLoad }}
                </ActionButton>
            </form>
            <div role="status">
                <p v-if="error" class="error-message">
                    {{ mode === 'load' ? `${text.loadHint} ${text.unavailable}` : text.unavailable }}
                </p>
                <div v-if="assertions" class="report-card">
                    <div class="report-row">
                        <span>{{ text.actualStatus }} {{ assertions.actual }}</span>
                        <span class="status-chip" :data-success="assertions.status">
                            {{ assertions.status ? text.passed : text.failed }}
                        </span>
                    </div>
                    <div v-if="assertions.bodyChecked" class="report-row">
                        <span>{{ text.bodyContains }}</span>
                        <span class="status-chip" :data-success="assertions.body">
                            {{
                                assertions.body === undefined
                                    ? text.inconclusive
                                    : assertions.body
                                      ? text.passed
                                      : text.failed
                            }}
                        </span>
                    </div>
                </div>
                <dl v-if="loadResult" class="metric-grid">
                    <div>
                        <dt>{{ text.count }}</dt>
                        <dd>{{ loadResult.count }}</dd>
                    </div>
                    <div>
                        <dt>{{ text.failed }}</dt>
                        <dd>{{ loadResult.failed }}</dd>
                    </div>
                    <div>
                        <dt>{{ text.p95 }}</dt>
                        <dd>{{ Math.round(loadResult.p95Ms) }} ms</dd>
                    </div>
                    <div>
                        <dt>{{ text.rate }}</dt>
                        <dd>{{ loadResult.requestsPerSecond.toFixed(1) }}</dd>
                    </div>
                    <div>
                        <dt>{{ text.duration }}</dt>
                        <dd>{{ Math.round(loadResult.durationMs) }} ms</dd>
                    </div>
                </dl>
            </div>
            <RequestCases
                v-if="mode === 'tests' && !embedded"
                :status="status"
                :contains="contains"
                @apply="applyCase"
            />
        </template>
    </section>
</template>
