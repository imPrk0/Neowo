<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { PopoverContent, PopoverRoot, PopoverTrigger } from 'reka-ui';
import ActionButton from '../ui/action-button.vue';
import { useLocale } from '../workbench/use-locale';

defineProps<{ importing: boolean }>();
const emit = defineEmits<{ files: []; curl: [opener: HTMLElement | undefined] }>();
const { text } = useLocale();
const menuOpen = ref(false);
const trigger = useTemplateRef('trigger');

function openCurl() {
    menuOpen.value = false;
    const opener: unknown = trigger.value?.$el;
    emit('curl', opener instanceof HTMLElement ? opener : undefined);
}
</script>

<template>
    <PopoverRoot v-model:open="menuOpen">
        <PopoverTrigger ref="trigger" as-child>
            <ActionButton :disabled="importing">
                <i class="icon-ui i-lucide-upload" aria-hidden="true" />
                {{ text.import }}
                <i class="icon-ui i-lucide-chevron-down" aria-hidden="true" />
            </ActionButton>
        </PopoverTrigger>
        <PopoverContent class="import-popover" align="start" :side-offset="6" :aria-label="text.import">
            <ActionButton
                variant="ghost"
                :title="text.importHint"
                @click="
                    menuOpen = false;
                    emit('files');
                "
            >
                <i class="icon-ui i-lucide-file-up" aria-hidden="true" />
                {{ text.importFiles }}
            </ActionButton>
            <ActionButton variant="ghost" aria-haspopup="dialog" @click="openCurl">
                <i class="icon-ui i-lucide-terminal" aria-hidden="true" />
                {{ text.importCurl }}
            </ActionButton>
        </PopoverContent>
    </PopoverRoot>
</template>
