<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
    SelectContent,
    SelectItem,
    SelectItemIndicator,
    SelectItemText,
    SelectPortal,
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectViewport,
    TabsContent,
    TabsList,
    TabsRoot,
    TabsTrigger
} from 'reka-ui';
import { RouterLink } from 'vue-router';
import { httpMethods } from '@neowo/contracts';
import ActionButton from '../ui/action-button.vue';
import RequestStatusMark from '../ui/request-status-mark.vue';
import ResponsePanel from './response-panel.vue';
import EndpointDesign from './endpoint-design.vue';
import VariableField from './variable-field.vue';
import { requestStatuses, shortMethods } from '../workbench/request-metadata';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';

const workbench = useWorkbench();
const { text } = useLocale();
const mode = ref<'design' | 'debug'>('debug');
const editorTab = ref('params');
watch(
    () => workbench.selectedId,
    () => {
        mode.value = 'debug';
        editorTab.value = 'params';
    }
);
const headers = computed({
    get: () => (workbench.selected ? workbench.headerText(workbench.selected) : ''),
    set(value: string) {
        if (workbench.selected) workbench.editHeaders(workbench.selected.id, value);
    }
});
const urlParts = computed(() => {
    const value = workbench.selected?.url ?? '';
    const fragmentAt = value.indexOf('#');
    const base = fragmentAt < 0 ? value : value.slice(0, fragmentAt);
    const fragment = fragmentAt < 0 ? '' : value.slice(fragmentAt);
    const queryAt = base.indexOf('?');
    return {
        path: queryAt < 0 ? base : base.slice(0, queryAt),
        fragment,
        params: [...new URLSearchParams(queryAt < 0 ? '' : base.slice(queryAt + 1))]
    };
});

function saveParams(entries: [string, string][]) {
    if (!workbench.selected) return;
    const { path, fragment } = urlParts.value;
    workbench.selected.url = `${path}${entries.length ? `?${new URLSearchParams(entries)}` : ''}${fragment}`;
}

function setParam(index: number, field: 0 | 1, event: Event) {
    if (!(event.target instanceof HTMLInputElement)) return;
    const { params } = urlParts.value;
    const row = params[index];
    if (!row) return;
    row[field] = event.target.value;
    saveParams(params);
}

async function send() {
    if (mode.value === 'debug' && workbench.selected) await workbench.send(workbench.selected);
}
</script>

<template>
    <div v-if="workbench.selected" class="request-page" :class="{ 'request-page-design': mode === 'design' }">
        <section class="request-section">
            <div class="request-context">
                <div class="request-modes" role="group" :aria-label="text.requestViews">
                    <button type="button" :aria-pressed="mode === 'design'" @click="mode = 'design'">
                        {{ text.design }}
                    </button>
                    <button type="button" :aria-pressed="mode === 'debug'" @click="mode = 'debug'">
                        {{ text.debug }}
                    </button>
                    <RouterLink :to="{ name: 'tests' }">{{ text.tests }}</RouterLink>
                    <RouterLink :to="{ name: 'load' }">{{ text.load }}</RouterLink>
                </div>
                <SelectRoot :key="workbench.selected.id" v-model="workbench.selected.status">
                    <SelectTrigger
                        class="button-ui ui-button request-status-trigger"
                        data-variant="ghost"
                        :aria-label="`${text.requestStatus} · ${text.requestStatuses[workbench.selected.status]}`"
                    >
                        <RequestStatusMark :status="workbench.selected.status" />
                        <SelectValue>{{ text.requestStatuses[workbench.selected.status] }}</SelectValue>
                        <i class="icon-ui i-lucide-chevron-down" aria-hidden="true" />
                    </SelectTrigger>
                    <SelectPortal>
                        <SelectContent class="request-select-menu" position="popper" align="start" :side-offset="5">
                            <SelectViewport class="request-select-viewport">
                                <SelectItem
                                    v-for="status in requestStatuses"
                                    :key="status"
                                    :value="status"
                                    class="request-select-option"
                                >
                                    <RequestStatusMark :status="status" />
                                    <SelectItemText>{{ text.requestStatuses[status] }}</SelectItemText>
                                    <SelectItemIndicator class="request-status-indicator">
                                        <i class="icon-ui i-lucide-check" aria-hidden="true" />
                                    </SelectItemIndicator>
                                </SelectItem>
                            </SelectViewport>
                        </SelectContent>
                    </SelectPortal>
                </SelectRoot>
                <h1 class="request-title">
                    <input
                        v-model="workbench.selected.name"
                        :placeholder="text.untitled"
                        :aria-label="text.requestName"
                        maxlength="120"
                    />
                </h1>
                <span v-if="mode === 'debug'" class="breadcrumb" :title="workbench.selectedCollection?.name">
                    <i class="icon-ui i-lucide-folder" aria-hidden="true" />
                    <span class="truncate">{{ workbench.selectedCollection?.name }}</span>
                </span>
            </div>
            <form class="request-form" @submit.prevent="send">
                <div class="url-bar">
                    <SelectRoot :key="workbench.selected.id" v-model="workbench.selected.method">
                        <SelectTrigger
                            class="method-trigger method-mark"
                            :aria-label="`${text.method} · ${workbench.selected.method}`"
                            :data-method="workbench.selected.method"
                            :title="workbench.selected.method"
                        >
                            <SelectValue>{{ shortMethods[workbench.selected.method] }}</SelectValue>
                            <i class="icon-ui i-lucide-chevron-down" aria-hidden="true" />
                        </SelectTrigger>
                        <SelectPortal>
                            <SelectContent class="request-select-menu" position="popper" align="start" :side-offset="5">
                                <SelectViewport class="request-select-viewport">
                                    <SelectItem
                                        v-for="method in httpMethods"
                                        :key="method"
                                        :value="method"
                                        class="request-select-option method-mark"
                                        :data-method="method"
                                    >
                                        <SelectItemText>{{ method }}</SelectItemText>
                                    </SelectItem>
                                </SelectViewport>
                            </SelectContent>
                        </SelectPortal>
                    </SelectRoot>
                    <VariableField
                        :key="workbench.selected.id"
                        v-model="workbench.selected.url"
                        :aria-label="text.requestUrl"
                        placeholder="https://api.example.com"
                        maxlength="4096"
                    />
                </div>
                <ActionButton v-if="mode === 'debug'" type="submit" variant="primary" :disabled="workbench.sending">
                    <i class="icon-ui i-lucide-send" aria-hidden="true" />
                    {{ workbench.sending ? text.running : text.send }}
                </ActionButton>
                <RouterLink v-else :to="{ name: 'docs' }" class="button-ui ui-button" data-variant="outline">
                    <i class="icon-ui i-lucide-book-open" aria-hidden="true" />
                    {{ text.previewDocs }}
                </RouterLink>
            </form>
            <EndpointDesign v-if="mode === 'design'" :key="workbench.selected.id" />
            <TabsRoot v-else v-model="editorTab" class="request-details">
                <TabsList class="detail-tabs" :aria-label="text.requests">
                    <TabsTrigger value="params">{{ text.params }}</TabsTrigger>
                    <TabsTrigger value="headers">{{ text.headers }}</TabsTrigger>
                    <TabsTrigger value="body">{{ text.body }}</TabsTrigger>
                </TabsList>
                <TabsContent class="request-detail" value="params">
                    <table class="parameter-table" :aria-label="text.params">
                        <thead>
                            <tr>
                                <th scope="col">{{ text.parameter }}</th>
                                <th scope="col">{{ text.value }}</th>
                                <th scope="col">
                                    <span class="sr-only">{{ text.removeParameter }}</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="([name, value], index) in urlParts.params" :key="index">
                                <td>
                                    <input
                                        :value="name"
                                        :aria-label="text.parameter"
                                        @change="setParam(index, 0, $event)"
                                    />
                                </td>
                                <td>
                                    <input
                                        :value="value"
                                        :aria-label="text.value"
                                        @change="setParam(index, 1, $event)"
                                    />
                                </td>
                                <td>
                                    <ActionButton
                                        variant="ghost"
                                        :aria-label="text.removeParameter"
                                        @click="saveParams(urlParts.params.filter((_, row) => row !== index))"
                                    >
                                        <i class="icon-ui i-lucide-trash-2" aria-hidden="true" />
                                    </ActionButton>
                                </td>
                            </tr>
                            <tr v-if="!urlParts.params.length">
                                <td colspan="3" class="parameter-empty">{{ text.emptyParams }}</td>
                            </tr>
                        </tbody>
                    </table>
                    <ActionButton variant="outline" @click="saveParams([...urlParts.params, ['', '']])">
                        <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                        {{ text.addParameter }}
                    </ActionButton>
                </TabsContent>
                <TabsContent class="request-detail" value="headers">
                    <VariableField
                        :key="workbench.selected.id"
                        v-model="headers"
                        multiline
                        :aria-label="text.headers"
                        placeholder="Accept: application/json"
                        maxlength="330000"
                    />
                </TabsContent>
                <TabsContent class="request-detail" value="body">
                    <VariableField
                        :key="workbench.selected.id"
                        v-model="workbench.selected.body"
                        multiline
                        :aria-label="text.body"
                        maxlength="262144"
                    />
                </TabsContent>
            </TabsRoot>
        </section>

        <ResponsePanel v-show="mode === 'debug'" :key="workbench.selected.id" />
    </div>
    <div v-else class="response-placeholder h-full">
        <span class="empty-icon"><i class="icon-ui i-lucide-panels-top-left" aria-hidden="true" /></span>
        {{ text.chooseRequest }}
    </div>
</template>
