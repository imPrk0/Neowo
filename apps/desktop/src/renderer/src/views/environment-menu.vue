<script setup lang="ts">
import { ref } from 'vue';
import { PopoverContent, PopoverRoot, PopoverTrigger } from 'reka-ui';
import ActionButton from '../ui/action-button.vue';
import { useLocale } from '../workbench/use-locale';
import { useWorkbench } from '../workbench/store';

const workbench = useWorkbench();
const { text } = useLocale();
const editingId = ref<string>();
const name = ref('');
const baseUrl = ref('');
const variables = ref('');
const error = ref(false);

function edit(useActive = true) {
    const current = useActive ? workbench.environment : undefined;
    editingId.value = current?.id;
    name.value = current ? current.name || text.value.local : '';
    baseUrl.value = current?.baseUrl ?? '';
    variables.value = current ? Array.from(current.variables, ([key, value]) => `${key}=${value}`).join('\n') : '';
    error.value = false;
}

function save() {
    if (workbench.saveEnvironment(editingId.value, name.value, baseUrl.value, variables.value)) edit();
    else error.value = true;
}

function remove() {
    if (!editingId.value) return;
    workbench.removeEnvironment(editingId.value);
    edit();
}
</script>

<template>
    <PopoverRoot @update:open="(open) => open && edit()">
        <PopoverTrigger as-child>
            <ActionButton variant="outline" class="environment-trigger">
                <i class="icon-ui i-lucide-layers" aria-hidden="true" />
                <span class="truncate">{{ workbench.environment?.name || text.local }}</span>
                <i class="icon-ui i-lucide-chevron-down" aria-hidden="true" />
            </ActionButton>
        </PopoverTrigger>
        <PopoverContent
            class="environment-panel"
            align="end"
            :side-offset="7"
            :collision-padding="12"
            :aria-label="text.environment"
        >
            <div class="environment-picker">
                <label class="form-field">
                    {{ text.activeEnvironment }}
                    <select v-model="workbench.activeEnvironmentId" @change="edit()">
                        <option v-for="entry in workbench.environments" :key="entry.id" :value="entry.id">
                            {{ entry.name || text.local }}
                        </option>
                    </select>
                </label>
                <ActionButton
                    variant="outline"
                    :aria-label="text.newEnvironment"
                    :title="text.newEnvironment"
                    @click="edit(false)"
                >
                    <i class="icon-ui i-lucide-plus" aria-hidden="true" />
                </ActionButton>
            </div>
            <form class="environment-form" @submit.prevent="save">
                <label class="form-field">
                    {{ text.environmentName }}
                    <input v-model="name" maxlength="60" required />
                </label>
                <label class="form-field">
                    {{ text.baseUrl }}
                    <input
                        v-model="baseUrl"
                        placeholder="https://api.example.com"
                        maxlength="4096"
                        spellcheck="false"
                    />
                </label>
                <label class="form-field">
                    {{ text.environmentVariables }}
                    <textarea v-model="variables" placeholder="accountId=123" spellcheck="false" maxlength="24000" />
                </label>
                <p class="environment-hint">{{ text.variableHint }}</p>
                <p v-if="error" class="error-message" role="alert">{{ text.invalidEnvironment }}</p>
                <div class="flex justify-between gap-2">
                    <ActionButton type="submit" variant="primary">{{ text.saveEnvironment }}</ActionButton>
                    <ActionButton v-if="editingId && editingId !== 'local'" @click="remove">
                        {{ text.removeEnvironment }}
                    </ActionButton>
                </div>
            </form>
        </PopoverContent>
    </PopoverRoot>
</template>
