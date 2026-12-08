<script setup lang="ts">
import { ref, useTemplateRef, watch } from 'vue';
import {
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogOverlay,
    DialogPortal,
    DialogRoot,
    DialogTitle
} from 'reka-ui';
import type { RequestDraft } from '@neowo/contracts';
import type { workbenchMessages } from '@neowo/i18n';
import ActionButton from '../ui/action-button.vue';
import { importCurl } from '../workbench/import-curl';
import { useLocale } from '../workbench/use-locale';

interface Choice {
    label: keyof (typeof workbenchMessages)['en'];
    icon: string;
    tone: string;
    wide?: boolean;
    select?: () => void;
}

const mode = defineModel<'choose' | 'curl' | null>({ required: true });
defineProps<{ importing: boolean }>();
const emit = defineEmits<{ http: []; files: []; curl: [draft: RequestDraft]; closeAutoFocus: [event: Event] }>();
const { text } = useLocale();
const command = ref('');
const invalid = ref(false);
const commandInput = useTemplateRef('commandInput');

const groups: { label: Choice['label']; choices: Choice[] }[] = [
    {
        label: 'create',
        choices: [
            { label: 'requestHttp', icon: 'i-lucide-globe', tone: 'violet', select: createHttp },
            { label: 'requestEventStream', icon: 'i-lucide-radio', tone: 'blue' },
            { label: 'requestWebSocket', icon: 'i-lucide-waypoints', tone: 'amber' },
            { label: 'requestSocketIo', icon: 'i-lucide-zap', tone: 'green' },
            { label: 'requestGrpc', icon: 'i-lucide-workflow', tone: 'amber' },
            { label: 'requestGraphql', icon: 'i-lucide-network', tone: 'pink' },
            { label: 'requestTcp', icon: 'i-lucide-ethernet-port', tone: 'green' },
            { label: 'requestMarkdown', icon: 'i-lucide-file-text', tone: 'blue' },
            { label: 'requestFolder', icon: 'i-lucide-folder', tone: 'violet', wide: true }
        ]
    },
    {
        label: 'import',
        choices: [
            { label: 'importAiDocs', icon: 'i-lucide-sparkles', tone: 'pink' },
            { label: 'importCurl', icon: 'i-lucide-terminal', tone: 'violet', select: openCurl },
            { label: 'importPastedText', icon: 'i-lucide-clipboard-paste', tone: 'blue' },
            { label: 'importIdea', icon: 'i-lucide-code-xml', tone: 'amber' },
            { label: 'importFiles', icon: 'i-lucide-file-up', tone: 'violet', wide: true, select: chooseFiles }
        ]
    }
];

watch(commandInput, (input) => input?.focus(), { flush: 'post' });

function close() {
    command.value = '';
    invalid.value = false;
    mode.value = null;
}

function createHttp() {
    close();
    emit('http');
}

function openCurl() {
    mode.value = 'curl';
}

function chooseFiles() {
    close();
    emit('files');
}

function submitCurl() {
    try {
        const draft = importCurl(command.value);
        close();
        emit('curl', draft);
    } catch {
        invalid.value = true;
    }
}
</script>

<template>
    <DialogRoot :open="mode !== null" @update:open="(open) => !open && close()">
        <DialogPortal>
            <DialogOverlay class="workbench-dialog-overlay" />
            <DialogContent
                class="workbench-dialog"
                :class="{ 'request-chooser': mode === 'choose' }"
                @close-auto-focus="emit('closeAutoFocus', $event)"
            >
                <DialogTitle class="dialog-title">
                    {{ mode === 'curl' ? text.importCurl : text.newRequest }}
                </DialogTitle>
                <DialogDescription class="text-muted-foreground text-sm">
                    {{ mode === 'curl' ? text.curlHint : text.requestChooserHint }}
                </DialogDescription>

                <template v-if="mode === 'choose'">
                    <section
                        v-for="group in groups"
                        :key="group.label"
                        class="choice-section"
                        :data-section="group.label"
                    >
                        <h3>{{ text[group.label] }}</h3>
                        <div class="choice-grid">
                            <button
                                v-for="choice in group.choices"
                                :key="choice.label"
                                type="button"
                                class="request-choice"
                                :class="{ 'wide-choice': choice.wide }"
                                :disabled="!choice.select || (choice.label === 'importFiles' && importing)"
                                :title="choice.label === 'importFiles' ? text.importHint : undefined"
                                @click="choice.select?.()"
                            >
                                <span class="choice-icon" :class="choice.tone" aria-hidden="true">
                                    <i class="icon-ui" :class="choice.icon" />
                                </span>
                                {{ text[choice.label] }}
                            </button>
                        </div>
                    </section>
                    <DialogClose as-child>
                        <ActionButton variant="ghost" class="chooser-close" :aria-label="text.closeDialog">
                            <i class="icon-ui i-lucide-x" aria-hidden="true" />
                        </ActionButton>
                    </DialogClose>
                </template>

                <form v-else class="environment-form" @submit.prevent="submitCurl">
                    <label class="form-field">
                        {{ text.curlCommand }}
                        <textarea
                            ref="commandInput"
                            v-model="command"
                            placeholder="curl 'https://api.example.com/items'"
                            spellcheck="false"
                            maxlength="600000"
                            required
                            @input="invalid = false"
                        />
                    </label>
                    <p v-if="invalid" class="error-message" role="alert">{{ text.invalidCurl }}</p>
                    <div class="flex justify-end gap-2">
                        <DialogClose as-child>
                            <ActionButton>{{ text.cancel }}</ActionButton>
                        </DialogClose>
                        <ActionButton type="submit" variant="primary">{{ text.import }}</ActionButton>
                    </div>
                </form>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>

<style scoped lang="scss">
.request-chooser {
    width: min(570px, calc(100vw - 30px));
    border-radius: 12px;
    box-shadow: 0 16px 48px #0003;

    .dialog-title {
        padding-right: 36px;
    }
}

.chooser-close {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 32px;
}

.choice-section {
    margin-top: 13px;

    h3 {
        margin: 0 0 6px;
        color: var(--muted-foreground);
        font-size: 0.85rem;
        font-weight: 650;
    }
}

.choice-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px 8px;
}

.request-choice {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 42px;
    padding: 6px 10px;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--background);
    font-weight: 550;
    text-align: start;

    &:disabled {
        opacity: 1;
        color: var(--muted-foreground);
    }

    &:enabled {
        border-color: color-mix(in srgb, var(--primary) 28%, var(--border));
        font-weight: 650;

        &:hover {
            background: var(--accent);
            color: var(--accent-foreground);
        }
    }
}

[data-section='import'] .request-choice:disabled {
    background: var(--muted);
}

.wide-choice {
    grid-column: 1 / -1;
}

.choice-icon {
    display: grid;
    flex: 0 0 27px;
    height: 27px;
    place-items: center;
    border-radius: var(--radius);
    background: color-mix(in srgb, currentColor 12%, var(--background));

    @each $tone in 'violet', 'blue', 'amber', 'green', 'pink' {
        &.#{$tone} {
            color: var(--#{$tone});
        }
    }
}
</style>
