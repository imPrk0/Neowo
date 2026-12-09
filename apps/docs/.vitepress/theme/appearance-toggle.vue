<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';
import type { Appearance } from '../appearance';
import { locales, rootLocale } from '../content/locales';

const appearance = defineModel<Appearance>({ required: true });
const { localeIndex } = useData();
const labels = computed(() => (locales.find(({ key }) => key === localeIndex.value) ?? rootLocale).copy.appearance);
const label = computed(() => `${labels.value.label}: ${labels.value[appearance.value]}`);

const nextAppearance = { auto: 'light', light: 'dark', dark: 'auto' } as const satisfies Record<Appearance, Appearance>;
const icons = { auto: 'appearance-monitor', light: 'vpi-sun', dark: 'vpi-moon' } satisfies Record<Appearance, string>;

function cycleAppearance() {
    appearance.value = nextAppearance[appearance.value];
}
</script>

<template>
    <button class="appearance-toggle" type="button" :aria-label="label" :title="label" @click="cycleAppearance">
        <span :class="icons[appearance]" aria-hidden="true" />
    </button>
</template>

<style scoped>
.appearance-toggle {
    display: grid;
    flex: none;
    place-items: center;
    width: 2.35rem;
    height: 2.35rem;
    border-radius: var(--radius);
    color: var(--muted-foreground);
    cursor: pointer;
    pointer-events: auto;
    font-size: 1.125rem;
}

.appearance-toggle:hover {
    color: var(--foreground);
    background: var(--muted);
}

.appearance-toggle:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 2px;
}

.appearance-monitor {
    position: relative;
    width: 1em;
    height: 1em;
}

.appearance-monitor::before {
    position: absolute;
    inset: 0.05em 0.05em 0.25em;
    border: 1.5px solid currentColor;
    border-radius: 0.14em;
    content: '';
}

.appearance-monitor::after {
    position: absolute;
    inset: auto 0.23em 0.04em;
    height: 0.24em;
    background:
        linear-gradient(currentColor, currentColor) center / 1.5px 100% no-repeat,
        linear-gradient(currentColor, currentColor) bottom / 100% 1.5px no-repeat;
    content: '';
}
</style>
