<script setup lang="ts">
import { computed, ref } from 'vue';
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui';
import { responseContentTypes } from '@neowo/contracts';
import ActionButton from '../ui/action-button.vue';
import { createDesignField, requestContentTypes } from '../workbench/endpoint-definition';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';
import DesignFields from './design-fields.vue';

const workbench = useWorkbench();
const { text } = useLocale();
const request = computed(() => workbench.selected);
const definition = computed(() => request.value?.definition);
const examples = computed(() => workbench.responseExamples[workbench.selectedId] ?? []);
const activeResponse = ref('0');
const collection = computed({
    get: () => workbench.selectedCollection?.id,
    set(id) {
        if (id) workbench.moveSelectedRequest(id);
    }
});
const formBody = computed(() => {
    const contentType = definition.value?.contentType;
    return contentType === 'application/x-www-form-urlencoded' || contentType === 'multipart/form-data';
});

function addResponse() {
    activeResponse.value = String(examples.value.length);
    workbench.responseExamples[workbench.selectedId] = [
        ...examples.value,
        {
            name: '',
            status: 200,
            contentType: 'application/json',
            body: '',
            headers: [],
            schema: createDesignField({ type: 'object', required: true })
        }
    ];
}

function removeResponse(index: number) {
    workbench.responseExamples[workbench.selectedId] = examples.value.filter((_, row) => row !== index);
    activeResponse.value = String(Math.max(0, Math.min(index, examples.value.length - 1)));
}
</script>

<template>
    <div v-if="request && definition" class="endpoint-design">
        <div class="design-metadata">
            <label class="form-field">
                {{ text.selectCollection }}
                <select v-model="collection">
                    <option v-for="item in workbench.collections" :key="item.id" :value="item.id">
                        {{ item.name }}
                    </option>
                </select>
            </label>
            <label class="form-field">
                {{ text.endpointTags }}
                <input v-model="definition.tags" :placeholder="text.tagHint" maxlength="240" />
            </label>
        </div>

        <section class="design-section">
            <h2>
                <i class="icon-ui i-lucide-file-text" aria-hidden="true" />
                {{ text.notes }}
            </h2>
            <textarea v-model="request.description" :aria-label="text.notes" maxlength="4000" />
        </section>

        <section class="design-section">
            <h2>
                <i class="icon-ui i-lucide-list-filter" aria-hidden="true" />
                {{ text.requestDefinition }}
            </h2>
            <TabsRoot default-value="headers" class="design-card">
                <TabsList class="detail-tabs" :aria-label="text.requestDefinition">
                    <TabsTrigger value="headers">{{ text.headers }}</TabsTrigger>
                    <TabsTrigger value="query">{{ text.queryParameters }}</TabsTrigger>
                    <TabsTrigger value="path">{{ text.pathParameters }}</TabsTrigger>
                    <TabsTrigger value="body">{{ text.body }}</TabsTrigger>
                    <TabsTrigger value="auth">{{ text.authorization }}</TabsTrigger>
                </TabsList>
                <TabsContent value="headers" class="design-content">
                    <DesignFields v-model:fields="definition.headers" :label="text.headers" />
                </TabsContent>
                <TabsContent value="query" class="design-content">
                    <DesignFields v-model:fields="definition.query" :label="text.queryParameters" />
                </TabsContent>
                <TabsContent value="path" class="design-content">
                    <DesignFields v-model:fields="definition.path" :label="text.pathParameters" mandatory />
                </TabsContent>
                <TabsContent value="body" class="design-content">
                    <label class="form-field design-content-type">
                        {{ text.contentType }}
                        <select v-model="definition.contentType">
                            <option v-for="format in requestContentTypes" :key="format" :value="format">
                                {{ format || text.noBodyDefined }}
                            </option>
                        </select>
                    </label>
                    <TabsRoot v-if="definition.contentType === 'application/json' || formBody" default-value="schema">
                        <TabsList class="detail-tabs" :aria-label="text.body">
                            <TabsTrigger value="schema">{{ text.dataStructure }}</TabsTrigger>
                            <TabsTrigger value="example">{{ text.bodyExample }}</TabsTrigger>
                        </TabsList>
                        <TabsContent value="schema">
                            <DesignFields
                                v-if="definition.contentType === 'application/json'"
                                v-model:root="definition.bodySchema"
                                :label="text.dataStructure"
                            />
                            <DesignFields v-else v-model:fields="definition.formFields" :label="text.dataStructure" />
                        </TabsContent>
                        <TabsContent value="example" class="design-body-example">
                            <textarea
                                v-model="definition.bodyExample"
                                :aria-label="text.bodyExample"
                                spellcheck="false"
                                maxlength="8192"
                            />
                        </TabsContent>
                    </TabsRoot>
                    <label v-else-if="definition.contentType" class="form-field">
                        {{ text.bodyExample }}
                        <textarea v-model="definition.bodyExample" spellcheck="false" maxlength="8192" />
                    </label>
                </TabsContent>
                <TabsContent value="auth" class="design-content">
                    <label class="form-field">
                        {{ text.authorizationRequirements }}
                        <textarea
                            v-model="definition.authorization"
                            :placeholder="text.authorizationHint"
                            maxlength="2000"
                        />
                    </label>
                </TabsContent>
            </TabsRoot>
        </section>

        <section class="design-section">
            <div class="design-heading">
                <h2>
                    <i class="icon-ui i-lucide-braces" aria-hidden="true" />
                    {{ text.designedResponses }}
                </h2>
                <ActionButton variant="outline" :disabled="examples.length >= 6" @click="addResponse">
                    <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                    {{ text.addResponse }}
                </ActionButton>
            </div>
            <TabsRoot v-if="examples.length" v-model="activeResponse" class="design-card">
                <TabsList class="detail-tabs design-response-tabs" :aria-label="text.designedResponses">
                    <TabsTrigger v-for="(example, index) in examples" :key="index" :value="String(index)">
                        {{ example.name?.trim() || text.expectedResponse }} · {{ example.status }}
                    </TabsTrigger>
                </TabsList>
                <TabsContent
                    v-for="(example, index) in examples"
                    :key="index"
                    :value="String(index)"
                    class="design-content"
                >
                    <div class="design-response-settings">
                        <label class="form-field">
                            {{ text.responseName }}
                            <input v-model="example.name" maxlength="120" />
                        </label>
                        <label class="form-field">
                            {{ text.expectedStatus }}
                            <input v-model.number="example.status" type="number" min="100" max="599" required />
                        </label>
                        <label class="form-field">
                            {{ text.contentType }}
                            <select v-model="example.contentType">
                                <option v-for="format in responseContentTypes" :key="format" :value="format">
                                    {{ format }}
                                </option>
                            </select>
                        </label>
                        <ActionButton variant="ghost" :aria-label="text.removeResponse" @click="removeResponse(index)">
                            <i class="icon-ui i-lucide-trash-2" aria-hidden="true" />
                        </ActionButton>
                    </div>
                    <TabsRoot default-value="example">
                        <TabsList class="detail-tabs" :aria-label="text.expectedResponse">
                            <TabsTrigger value="example">{{ text.bodyExample }}</TabsTrigger>
                            <TabsTrigger v-if="example.contentType === 'application/json'" value="schema">
                                {{ text.dataStructure }}
                            </TabsTrigger>
                            <TabsTrigger value="headers">{{ text.responseHeaders }}</TabsTrigger>
                        </TabsList>
                        <TabsContent value="example" class="design-body-example">
                            <textarea
                                v-model="example.body"
                                :aria-label="text.exampleBody"
                                spellcheck="false"
                                maxlength="8192"
                            />
                        </TabsContent>
                        <TabsContent v-if="example.contentType === 'application/json'" value="schema">
                            <DesignFields v-model:root="example.schema" :label="text.dataStructure" />
                        </TabsContent>
                        <TabsContent value="headers">
                            <DesignFields v-model:fields="example.headers" :label="text.responseHeaders" />
                        </TabsContent>
                    </TabsRoot>
                </TabsContent>
            </TabsRoot>
            <p v-else class="design-empty">{{ text.noExpectedResponses }}</p>
        </section>
    </div>
</template>
