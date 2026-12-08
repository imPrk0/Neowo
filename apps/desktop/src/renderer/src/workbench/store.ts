import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { httpRequestSchema } from '@neowo/contracts';
import type { RequestDraft, RequestResult } from '@neowo/contracts';
import { createEndpointDefinition } from './endpoint-definition';
import type { DesignedResponse } from './endpoint-definition';
import { environmentVariables, parseEnvironment, resolveRequestUrl, substituteVariables } from './environment';
import type { EnvironmentSettings } from './environment';
import { importRequests } from './import-requests';
import { defaultRequestStatus } from './request-metadata';
import type { RequestStatus } from './request-metadata';

interface Environment extends EnvironmentSettings {
    id: string;
}

export interface RequestCase {
    id: string;
    name: string;
    status: number;
    contains: string;
}

interface WorkbenchRequest extends RequestDraft {
    id: string;
    status: RequestStatus;
    definition: ReturnType<typeof createEndpointDefinition>;
}

interface Collection {
    id: string;
    name: string;
    requests: WorkbenchRequest[];
}

export const useWorkbench = defineStore('workbench', () => {
    const collections = ref<Collection[]>([]);
    const selectedId = ref('');
    const collectionId = ref('');
    const selectedCollection = computed(() => collections.value.find(({ id }) => id === collectionId.value));
    const selected = computed(() => selectedCollection.value?.requests.find(({ id }) => id === selectedId.value));
    const opened = ref<string[]>([]);
    const results = ref<Record<string, RequestResult>>({});
    const sending = ref(false);
    const headerEdits = ref<Record<string, string>>({});
    const environments = ref<Environment[]>([{ id: 'local', name: '', baseUrl: '', variables: new Map() }]);
    const activeEnvironmentId = ref('local');
    const environment = computed(() => environments.value.find(({ id }) => id === activeEnvironmentId.value));
    const responseExamples = ref<Record<string, DesignedResponse[]>>({});
    const requestCases = ref<Record<string, RequestCase[]>>({});
    let sequence = 0;

    function nextId() {
        sequence += 1;
        return String(sequence);
    }

    function select(id: string) {
        if (!opened.value.includes(id)) opened.value.push(id);
        selectedId.value = id;
        const parent = collections.value.find(({ requests }) => requests.some((request) => request.id === id));
        if (parent) collectionId.value = parent.id;
    }

    function close(id: string) {
        const index = opened.value.indexOf(id);
        if (index < 0) return;
        opened.value.splice(index, 1);
        if (selectedId.value === id) {
            const next = opened.value[Math.max(0, index - 1)];
            if (next) select(next);
            else selectedId.value = '';
        }
    }

    function createRequest(draft: RequestDraft): WorkbenchRequest {
        return { ...draft, id: nextId(), status: defaultRequestStatus, definition: createEndpointDefinition() };
    }

    function moveSelectedRequest(targetId: string) {
        const request = selected.value;
        const source = selectedCollection.value;
        const target = collections.value.find(({ id }) => id === targetId);
        if (!request || !source || !target || source === target) return;
        source.requests = source.requests.filter(({ id }) => id !== request.id);
        target.requests.push(request);
        collectionId.value = target.id;
    }

    function addCollection(name: string, requests: RequestDraft[] = []) {
        const collection = { id: nextId(), name, requests: requests.map(createRequest) };
        collections.value.push(collection);
        const first = collection.requests[0];
        if (first) select(first.id);
        else {
            collectionId.value = collection.id;
            selectedId.value = '';
        }
    }

    function addRequestDraft(draft: RequestDraft, collectionName: string) {
        if (!selectedCollection.value) addCollection(collectionName);
        const collection = selectedCollection.value;
        if (!collection) return;
        const request = createRequest(draft);
        collection.requests.push(request);
        select(request.id);
    }

    function addRequest(name: string, collectionName: string) {
        addRequestDraft({ name, method: 'GET', url: '', headers: [], body: '', description: '' }, collectionName);
    }

    async function importFiles(files: FileList, defaultName: string) {
        let added = 0;
        let skipped = 0;
        for (const file of Array.from(files).slice(0, 20)) {
            try {
                if (file.size > 2 * 1024 * 1024) throw new Error('Import exceeds the file size limit.');
                const result = importRequests(await file.text(), file.name);
                skipped += result.skipped;
                if (result.requests.length) {
                    addCollection(result.name || defaultName, result.requests);
                    added += result.requests.length;
                }
            } catch {
                skipped += 1;
            }
        }
        return { added, skipped: skipped + Math.max(0, files.length - 20) };
    }

    function seedLocalUrl(value: string) {
        const local = environments.value.find(({ id }) => id === 'local');
        if (local && !local.baseUrl) local.baseUrl = value;
    }

    function saveEnvironment(id: string | undefined, name: string, url: string, variables: string) {
        const parsed = parseEnvironment(name, url, variables);
        if (
            !parsed ||
            environments.value.some(
                (option) => option.id !== id && option.name.toLowerCase() === parsed.name.toLowerCase()
            )
        )
            return false;
        const existing = environments.value.find((option) => option.id === id);
        if (existing) Object.assign(existing, parsed);
        else {
            if (environments.value.length >= 20) return false;
            const created = { id: nextId(), ...parsed };
            environments.value.push(created);
            activeEnvironmentId.value = created.id;
        }
        return true;
    }

    function removeEnvironment(id: string) {
        if (id === 'local') return;
        environments.value = environments.value.filter((option) => option.id !== id);
        if (activeEnvironmentId.value === id) activeEnvironmentId.value = 'local';
    }

    function addCase(requestId: string, name: string, status: number, contains: string) {
        const cases = requestCases.value[requestId] ?? [];
        if (
            cases.length >= 20 ||
            !name.trim() ||
            name.length > 120 ||
            !Number.isInteger(status) ||
            status < 100 ||
            status > 599 ||
            contains.length > 4096
        )
            return false;
        requestCases.value[requestId] = [...cases, { id: nextId(), name: name.trim(), status, contains }];
        return true;
    }

    function removeCase(requestId: string, id: string) {
        requestCases.value[requestId] = requestCases.value[requestId]?.filter((entry) => entry.id !== id) ?? [];
    }

    function headerText(draft: RequestDraft & { id: string }) {
        return headerEdits.value[draft.id] ?? draft.headers.map(([key, value]) => `${key}: ${value}`).join('\n');
    }

    function editHeaders(id: string, value: string) {
        headerEdits.value[id] = value;
    }

    function compileRequest(draft: RequestDraft & { id: string }) {
        const selectedEnvironment = environment.value;
        if (!selectedEnvironment) return undefined;
        const variables = environmentVariables(selectedEnvironment);
        const { method, url, body } = draft;
        const lines = headerText(draft)
            .split('\n')
            .filter((line) => line.trim());
        if (lines.some((line) => !line.includes(':'))) return undefined;
        const entries = lines.map((line) => {
            const separator = line.indexOf(':');
            return [line.slice(0, separator).trim(), substituteVariables(line.slice(separator + 1).trim(), variables)];
        });
        const resolved = resolveRequestUrl(url, selectedEnvironment);
        const content = substituteVariables(body, variables);
        const result = httpRequestSchema.safeParse({ method, url: resolved, headers: entries, body: content });
        return result.success ? result.data : undefined;
    }

    async function send(draft: RequestDraft & { id: string }) {
        if (sending.value) return;
        const request = compileRequest(draft);
        if (!request) {
            results.value[draft.id] = { ok: false, code: 'invalid' };
            return;
        }
        sending.value = true;
        delete results.value[draft.id];
        try {
            results.value[draft.id] = await window.neowo.sendRequest(request);
        } catch {
            results.value[draft.id] = { ok: false, code: 'unavailable' };
        } finally {
            sending.value = false;
        }
    }

    return {
        collections,
        selected,
        selectedCollection,
        selectedId,
        opened,
        results,
        sending,
        environments,
        environment,
        activeEnvironmentId,
        responseExamples,
        requestCases,
        addCase,
        removeCase,
        seedLocalUrl,
        saveEnvironment,
        removeEnvironment,
        select,
        close,
        addCollection,
        addRequest,
        addRequestDraft,
        moveSelectedRequest,
        importFiles,
        headerText,
        editHeaders,
        compileRequest,
        send
    };
});
