<script setup lang="ts">
import { useData, useRoute, withBase } from 'vitepress';
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { locales, rootLocale } from '../content/locales';
import {
    analyticsPreferenceKey,
    parseAnalyticsPreference,
    recordPageView,
    startAnalytics,
    stopAnalytics,
    type AnalyticsPreference
} from './analytics';

const { localeIndex } = useData();
const route = useRoute();
const locale = computed(() => locales.find(({ key }) => key === localeIndex.value) ?? rootLocale);
const copy = computed(() => locale.value.copy.cookies);
const privacyUrl = computed(() => withBase(`${locale.value.prefix}/privacy#cookie-settings`));
const ready = ref(false);
const open = ref(false);
const preference = ref<AnalyticsPreference | null>(null);
const heading = ref<HTMLElement>();
let settingsTrigger: HTMLButtonElement | undefined;
let started = false;
let previousPage = '';

function applyPreference(value: AnalyticsPreference | null, canReload: boolean): void {
    preference.value = value;
    if (value === 'granted') {
        if (!started || !previousPage) {
            startAnalytics();
            started = true;
        }
        previousPage = recordPageView(previousPage);
    } else {
        previousPage = '';
        stopAnalytics();
        if (started && canReload) window.location.reload();
    }
}

function selectPreference(value: AnalyticsPreference): void {
    let persisted = false;
    try {
        localStorage.setItem(analyticsPreferenceKey, value);
        persisted = true;
    } catch {
        // Keep the choice for this page when storage is unavailable.
    }
    applyPreference(value, persisted);
    closeSettings();
}

function openSettings(event: MouseEvent): void {
    if (event.currentTarget instanceof HTMLButtonElement) settingsTrigger = event.currentTarget;
    open.value = true;
    void nextTick(() => heading.value?.focus());
}

function closeSettings(): void {
    open.value = false;
    settingsTrigger?.focus();
    settingsTrigger = undefined;
}

function syncPreference(event: StorageEvent): void {
    if (event.storageArea === window.localStorage && (event.key === analyticsPreferenceKey || event.key === null)) {
        const value = parseAnalyticsPreference(event.newValue);
        applyPreference(value, true);
        open.value = value === null;
    }
}

onMounted(() => {
    if (import.meta.env.VITE_NEOWO_DOCS_ANALYTICS !== '1') return;
    let saved: AnalyticsPreference | null = null;
    try {
        saved = parseAnalyticsPreference(localStorage.getItem(analyticsPreferenceKey));
        window.addEventListener('storage', syncPreference);
    } catch {
        // Ask again when storage is unavailable.
    }
    applyPreference(saved, false);
    open.value = saved === null;
    ready.value = true;
});

onUnmounted(() => window.removeEventListener('storage', syncPreference));

watch(
    () => route.path,
    async () => {
        await nextTick();
        if (preference.value === 'granted') previousPage = recordPageView(previousPage);
    }
);
</script>

<template>
    <slot :ready="ready" :label="copy.settings" :open-settings="openSettings" />
    <section
        v-if="ready && open"
        class="analytics-consent"
        aria-labelledby="analytics-consent-title"
        @keydown.esc="preference !== null && closeSettings()"
    >
        <h2 id="analytics-consent-title" ref="heading" tabindex="-1">{{ copy.title }}</h2>
        <p>
            {{ copy.description }}
            <a :href="privacyUrl">{{ locale.copy.nav.privacy }}</a>
        </p>
        <div class="analytics-consent-actions">
            <button type="button" :aria-pressed="preference === 'denied'" @click="selectPreference('denied')">
                {{ copy.reject }}
            </button>
            <button type="button" :aria-pressed="preference === 'granted'" @click="selectPreference('granted')">
                {{ copy.accept }}
            </button>
            <button v-if="preference !== null" type="button" @click="closeSettings">{{ copy.close }}</button>
        </div>
    </section>
</template>

<style scoped>
.analytics-consent {
    position: fixed;
    z-index: 100;
    inset-inline: auto 1rem;
    bottom: 1rem;
    width: min(28rem, calc(100% - 2rem));
    max-height: calc(100dvh - 2rem);
    overflow: auto;
    padding: 1rem;
    color: var(--foreground);
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: 0 4px 24px rgb(0 0 0 / 16%);
}

h2 {
    font-weight: 600;
}

p {
    margin-block: 0.5rem 1rem;
}

a {
    color: var(--primary);
    text-decoration: underline;
}

.analytics-consent-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

button {
    padding: 0.35rem 0.75rem;
    border: 1px solid var(--border);
    border-radius: var(--radius);
    background: var(--muted);
}

button:hover,
button[aria-pressed='true'] {
    border-color: var(--primary);
}

:focus-visible {
    outline: 2px solid var(--ring);
    outline-offset: 2px;
}
</style>
