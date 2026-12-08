<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import type { WindowControlsApi } from '@neowo/contracts';
import { useLocale } from '../workbench/use-locale';

const { controls } = defineProps<{ controls: WindowControlsApi }>();
const { text } = useLocale();
const maximized = ref(false);
let unsubscribe: (() => void) | undefined;

onMounted(async () => {
    let receivedChange = false;
    unsubscribe = controls.onMaximizedChanged((value) => {
        receivedChange = true;
        maximized.value = value;
    });
    const initial = await controls.isMaximized();
    if (!receivedChange) maximized.value = initial;
});

onUnmounted(() => unsubscribe?.());
</script>

<template>
    <div class="window-controls">
        <button
            type="button"
            :aria-label="text.minimizeWindow"
            :title="text.minimizeWindow"
            @click="controls.perform('minimize')"
        >
            <i class="icon-ui i-lucide-minus" aria-hidden="true" />
        </button>
        <button
            type="button"
            :aria-label="maximized ? text.restoreWindow : text.maximizeWindow"
            :title="maximized ? text.restoreWindow : text.maximizeWindow"
            @click="controls.perform('toggle-maximize')"
        >
            <i class="icon-ui" :class="maximized ? 'i-lucide-copy' : 'i-lucide-square'" aria-hidden="true" />
        </button>
        <button
            type="button"
            :aria-label="text.closeWindow"
            :title="text.closeWindow"
            @click="controls.perform('close')"
        >
            <i class="icon-ui i-lucide-x" aria-hidden="true" />
        </button>
    </div>
</template>

<style scoped lang="scss">
.window-controls {
    display: flex;
    flex-shrink: 0;
    align-self: stretch;
    margin-left: auto;
    margin-right: calc(-1 * var(--topbar-gutter));
    app-region: no-drag;

    button {
        display: grid;
        place-items: center;
        width: 46px;
        padding: 0;
        border: 0;
        background: transparent;

        &:hover {
            background: var(--accent);
        }

        &:last-child:hover {
            color: var(--red);
            background: var(--status-bad);
        }

        &:focus-visible {
            outline-offset: -3px;
        }
    }
}
</style>
