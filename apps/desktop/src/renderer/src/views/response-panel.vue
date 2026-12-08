<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui';
import ActionButton from '../ui/action-button.vue';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';
import QualityView from './quality-view.vue';

const workbench = useWorkbench();
const { text } = useLocale();
const tab = ref('body');
const display = ref<'pretty' | 'raw'>('pretty');
const showAssertions = ref(false);
const result = computed(() => workbench.results[workbench.selectedId]);
const response = computed(() => (result.value?.ok ? result.value : undefined));
const contentType = computed(
    () => response.value?.headers.find(([name]) => name.toLowerCase() === 'content-type')?.[1].split(';')[0]
);

watch(response, (current) => {
    if (!current) tab.value = 'body';
});

const body = computed(() => {
    const current = response.value;
    if (!current) return '';
    if (display.value === 'raw' || current.truncated) return current.body;
    try {
        return JSON.stringify(JSON.parse(current.body), null, 4);
    } catch {
        return current.body;
    }
});
</script>

<template>
    <section class="response-section" :aria-label="text.response">
        <TabsRoot v-model="tab" class="response-details">
            <header class="response-heading">
                <TabsList class="detail-tabs" :aria-label="text.response">
                    <TabsTrigger value="body">
                        <i class="icon-ui i-lucide-arrow-down-to-line" aria-hidden="true" />
                        {{ text.response }}
                    </TabsTrigger>
                    <TabsTrigger value="headers" :disabled="!response">{{ text.responseHeaders }}</TabsTrigger>
                </TabsList>
                <div v-if="response" class="response-meta">
                    <span class="status-chip" :data-success="response.status < 400">HTTP {{ response.status }}</span>
                    <span>{{ Math.round(response.durationMs) }} ms</span>
                    <span>{{ response.bytes }} B</span>
                </div>
            </header>
            <div class="response-body" :data-assertions="showAssertions">
                <TabsContent value="body" class="response-data">
                    <template v-if="response">
                        <div class="response-tools">
                            <div class="response-format" role="group" :aria-label="text.responseFormat">
                                <button type="button" :aria-pressed="display === 'pretty'" @click="display = 'pretty'">
                                    {{ text.pretty }}
                                </button>
                                <button type="button" :aria-pressed="display === 'raw'" @click="display = 'raw'">
                                    {{ text.raw }}
                                </button>
                            </div>
                            <span v-if="contentType" class="response-type">{{ contentType }}</span>
                        </div>
                        <p v-if="response.truncated" class="text-xs text-muted-foreground">{{ text.truncated }}</p>
                        <pre v-if="body">{{ body }}</pre>
                        <p v-else>{{ text.noBody }}</p>
                    </template>
                    <div v-else class="response-placeholder" role="status">
                        <span class="empty-icon"><i class="icon-ui i-lucide-braces" aria-hidden="true" /></span>
                        <strong v-if="workbench.sending">{{ text.pending }}</strong>
                        <strong v-else-if="result && !result.ok">
                            {{
                                result.code === 'unauthorized' || result.code === 'cancelled'
                                    ? text.requestError
                                    : text[result.code]
                            }}
                        </strong>
                        <template v-else>
                            <strong>{{ text.waiting }}</strong>
                            <p>{{ text.responseHint }}</p>
                        </template>
                    </div>
                </TabsContent>
                <TabsContent value="headers" class="response-data">
                    <dl v-if="response">
                        <template v-for="([name, value], index) in response.headers" :key="index">
                            <dt>{{ name }}</dt>
                            <dd>{{ value }}</dd>
                        </template>
                    </dl>
                </TabsContent>
                <aside
                    v-show="showAssertions"
                    id="request-assertions"
                    class="response-assertions"
                    :aria-label="text.assertions"
                >
                    <QualityView mode="tests" embedded />
                </aside>
                <div class="response-rail">
                    <ActionButton
                        variant="ghost"
                        :title="text.assertions"
                        :aria-label="text.assertions"
                        :aria-expanded="showAssertions"
                        aria-controls="request-assertions"
                        @click="showAssertions = !showAssertions"
                    >
                        <i
                            class="icon-ui"
                            :class="showAssertions ? 'i-lucide-panel-right-close' : 'i-lucide-panel-right-open'"
                            aria-hidden="true"
                        />
                    </ActionButton>
                </div>
            </div>
        </TabsRoot>
    </section>
</template>
