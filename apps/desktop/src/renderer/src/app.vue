<script setup lang="ts">
import { computed, onMounted, ref, watchEffect } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';
import { localeLabels, locales } from '@neowo/i18n';
import type { RequestDraft } from '@neowo/contracts';
import logo from '../../../../../Neowo.svg';
import ActionButton from './ui/action-button.vue';
import RequestStatusMark from './ui/request-status-mark.vue';
import WindowControls from './ui/window-controls.vue';
import EnvironmentMenu from './views/environment-menu.vue';
import ImportMenu from './views/import-menu.vue';
import NewRequestDialog from './views/new-request-dialog.vue';
import { shortMethods } from './workbench/request-metadata';
import { useLocale } from './workbench/use-locale';
import { useWorkbench } from './workbench/store';

const router = useRouter();
const workbench = useWorkbench();
const { locale, text } = useLocale();
const windowControls = window.neowo.windowControls;
const query = ref('');
const creating = ref(false);
const collectionName = ref('');
const dismissed = ref<string[]>([]);
const fileInput = ref<HTMLInputElement>();
const importState = ref<{ added: number; skipped: number }>();
const importing = ref(false);
const requestDialog = ref<'choose' | 'curl' | null>(null);
let requestDialogOpener: HTMLElement | undefined;
const navigation = [
    { name: 'requests', icon: 'i-lucide-panels-top-left' },
    { name: 'tests', icon: 'i-lucide-circle-check' },
    { name: 'load', icon: 'i-lucide-activity' },
    { name: 'docs', icon: 'i-lucide-book-open' }
] as const;
const filtered = computed(() => {
    const search = query.value.trim().toLowerCase();
    if (!search) return workbench.collections;
    return workbench.collections
        .map((collection) => ({
            ...collection,
            requests: collection.requests.filter(({ name, url, method }) =>
                `${collection.name} ${name} ${url} ${method}`.toLowerCase().includes(search)
            )
        }))
        .filter(({ requests }) => requests.length);
});
const tabs = computed(() =>
    workbench.opened.flatMap((id) =>
        workbench.collections.flatMap(({ requests }) => requests.filter((request) => request.id === id))
    )
);

watchEffect(() => {
    document.documentElement.lang = locale.value;
    document.title = text.value.title;
});

onMounted(async () => {
    workbench.addCollection(text.value.demoCollection, [
        {
            name: text.value.demoSuccess,
            method: 'GET',
            url: '{{baseUrl}}/example',
            headers: [['Accept', 'application/json']],
            body: '',
            description: text.value.demoDescription
        },
        {
            name: text.value.demoFailure,
            method: 'GET',
            url: '{{baseUrl}}/example/failure',
            headers: [],
            body: '',
            description: text.value.demoFailureDescription
        }
    ]);
    try {
        workbench.seedLocalUrl(await window.neowo.getMockUrl());
    } catch {
        // The environment remains editable when the local example is unavailable.
    }
});

function toggleCollection(id: string) {
    dismissed.value = dismissed.value.includes(id)
        ? dismissed.value.filter((value) => value !== id)
        : [...dismissed.value, id];
}

async function openRequest(id: string) {
    workbench.select(id);
    await router.push({ name: 'requests' });
}

async function newRequest() {
    workbench.addRequest(text.value.untitled, text.value.defaultCollection);
    await router.push({ name: 'requests' });
}

function chooseRequest(event: MouseEvent) {
    requestDialogOpener = event.currentTarget instanceof HTMLElement ? event.currentTarget : undefined;
    requestDialog.value = 'choose';
}

function openCurlImport(opener: HTMLElement | undefined) {
    requestDialogOpener = opener;
    requestDialog.value = 'curl';
}

function restoreRequestDialogFocus(event: Event) {
    if (requestDialogOpener?.isConnected) {
        event.preventDefault();
        requestDialogOpener.focus();
    }
    requestDialogOpener = undefined;
}

async function createCollection() {
    const name = collectionName.value.trim();
    if (!name) return;
    workbench.addCollection(name);
    collectionName.value = '';
    query.value = '';
    creating.value = false;
    await router.push({ name: 'requests' });
}

async function importRequest(request: RequestDraft) {
    workbench.addRequestDraft(request, text.value.defaultCollection);
    query.value = '';
    await router.push({ name: 'requests' });
}

async function readImport() {
    const input = fileInput.value;
    if (!input?.files?.length || importing.value) return;
    importing.value = true;
    try {
        importState.value = await workbench.importFiles(input.files, text.value.defaultCollection);
        if (importState.value.added) await router.push({ name: 'requests' });
    } finally {
        input.value = '';
        importing.value = false;
    }
}
</script>

<template>
    <div class="desktop-shell">
        <header class="topbar">
            <RouterLink :to="{ name: 'requests' }" class="brand">
                <img class="brand-mark" :src="logo" alt="" width="32" height="32" />
                {{ text.title }}
            </RouterLink>
            <div class="workspace-name">
                <i class="icon-ui i-lucide-box" aria-hidden="true" />
                {{ text.workspace }}
            </div>
            <div class="topbar-actions flex items-center gap-2">
                <input ref="fileInput" type="file" accept=".json,.bru" multiple hidden @change="readImport" />
                <ImportMenu :importing="importing" @files="fileInput?.click()" @curl="openCurlImport" />
            </div>
            <WindowControls v-if="windowControls" :controls="windowControls" />
        </header>

        <div class="desktop-body">
            <nav :aria-label="text.navigation" class="workbench-navigation">
                <RouterLink
                    v-for="item in navigation"
                    :key="item.name"
                    :to="{ name: item.name }"
                    class="nav-item"
                    :title="text[item.name]"
                >
                    <i class="icon-ui" :class="item.icon" aria-hidden="true" />
                    {{ text[item.name] }}
                </RouterLink>
                <RouterLink :to="{ name: 'example' }" class="nav-item example-link" :title="text.source">
                    <i class="icon-ui i-lucide-flask-conical" aria-hidden="true" />
                    {{ text.source }}
                </RouterLink>
            </nav>
            <aside class="collection-pane" aria-labelledby="workbench-collections">
                <div class="collection-controls">
                    <label class="search-field">
                        <i class="icon-ui i-lucide-search" aria-hidden="true" />
                        <input v-model="query" type="search" :aria-label="text.search" :placeholder="text.search" />
                    </label>
                    <ActionButton
                        variant="outline"
                        :title="text.newCollection"
                        :aria-label="text.newCollection"
                        :aria-expanded="creating"
                        @click="creating = !creating"
                    >
                        <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                    </ActionButton>
                </div>
                <form v-if="creating" class="collection-form" @submit.prevent="createCollection">
                    <input
                        v-model="collectionName"
                        :aria-label="text.collectionName"
                        :placeholder="text.collectionName"
                        maxlength="120"
                        required
                    />
                    <ActionButton type="submit">{{ text.create }}</ActionButton>
                </form>
                <h2 id="workbench-collections" class="collection-heading">
                    <i class="icon-ui i-lucide-folder-tree" aria-hidden="true" />
                    {{ text.collections }}
                </h2>
                <div class="collection-scroll">
                    <p v-if="!filtered.length" class="text-xs text-muted-foreground">{{ text.noMatches }}</p>
                    <div v-for="collection in filtered" :key="collection.id" class="collection">
                        <button
                            class="collection-label"
                            :aria-expanded="!dismissed.includes(collection.id)"
                            @click="toggleCollection(collection.id)"
                        >
                            <i
                                class="icon-ui"
                                :class="
                                    dismissed.includes(collection.id)
                                        ? 'i-lucide-chevron-right'
                                        : 'i-lucide-chevron-down'
                                "
                                aria-hidden="true"
                            />
                            <i class="icon-ui i-lucide-folder" aria-hidden="true" />
                            <span class="truncate">{{ collection.name }}</span>
                            <span class="ml-auto text-xs text-muted-foreground">
                                {{ collection.requests.length }}
                            </span>
                        </button>
                        <ul v-if="!dismissed.includes(collection.id)" class="collection-requests">
                            <li v-for="request in collection.requests" :key="request.id">
                                <button
                                    class="collection-request"
                                    :aria-current="workbench.selectedId === request.id ? 'true' : undefined"
                                    @click="openRequest(request.id)"
                                >
                                    <span class="method-mark" :data-method="request.method" :title="request.method">
                                        {{ shortMethods[request.method] }}
                                    </span>
                                    <span class="truncate">{{ request.name }}</span>
                                    <span
                                        class="collection-request-status"
                                        :title="text.requestStatuses[request.status]"
                                    >
                                        <RequestStatusMark :status="request.status" />
                                        <span class="sr-only">{{ text.requestStatuses[request.status] }}</span>
                                    </span>
                                </button>
                            </li>
                        </ul>
                    </div>
                    <ActionButton class="collection-create" aria-haspopup="dialog" @click="chooseRequest">
                        <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                        {{ text.newRequest }}
                    </ActionButton>
                </div>
                <p v-if="importState" class="import-state" role="status">
                    {{ text.imported }} {{ importState.added }} · {{ text.skipped }} {{ importState.skipped }}
                </p>
            </aside>

            <main class="main-pane">
                <div v-if="$route.name === 'requests'" class="workspace-toolbar">
                    <div class="request-tabs">
                        <div
                            v-for="request in tabs"
                            :key="request.id"
                            class="request-tab"
                            :data-active="request.id === workbench.selectedId"
                        >
                            <button
                                :aria-current="workbench.selectedId === request.id ? 'true' : undefined"
                                @click="openRequest(request.id)"
                            >
                                <span class="method-mark" :data-method="request.method" :title="request.method">
                                    {{ shortMethods[request.method] }}
                                </span>
                                <span class="truncate">{{ request.name }}</span>
                            </button>
                            <button
                                class="close-tab"
                                :aria-label="`${text.closeTab} ${request.name}`"
                                @click="workbench.close(request.id)"
                            >
                                <i class="icon-ui i-lucide-x" aria-hidden="true" />
                            </button>
                        </div>
                        <ActionButton
                            variant="ghost"
                            :aria-label="text.newRequest"
                            aria-haspopup="dialog"
                            @click="chooseRequest"
                        >
                            <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                        </ActionButton>
                    </div>
                    <EnvironmentMenu />
                </div>
                <div class="route-content"><RouterView /></div>
            </main>
        </div>

        <footer class="statusbar">
            <span>
                <i class="icon-ui i-lucide-hard-drive" aria-hidden="true" />
                {{ text.localOnly }}
            </span>
            <span>{{ text.session }}</span>
            <label class="ml-auto">
                <i class="icon-ui i-lucide-languages" aria-hidden="true" />
                <select v-model="locale" :aria-label="text.locale">
                    <option v-for="option in locales" :key="option" :value="option" :lang="option">
                        {{ localeLabels[option] }}
                    </option>
                </select>
            </label>
        </footer>

        <NewRequestDialog
            v-model="requestDialog"
            :importing="importing"
            @http="newRequest"
            @curl="importRequest"
            @files="fileInput?.click()"
            @close-auto-focus="restoreRequestDialogFocus"
        />
    </div>
</template>
