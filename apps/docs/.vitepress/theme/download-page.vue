<script setup lang="ts">
import { computed, ref } from 'vue';
import type { SiteCopy } from '../content/locales';

const props = defineProps<{ copy: SiteCopy['download']; guideUrl: string; repositoryUrl: string | null }>();
const platformIcons = {
    macOS: 'i-fontisto-apple?mask',
    Windows: null,
    Linux: 'i-flat-color-icons-linux'
} as const;
const platformNames = ['macOS', 'Windows', 'Linux'] as const;
const selected = ref<(typeof platformNames)[number]>('macOS');
const releasesUrl = computed(() => (props.repositoryUrl ? `${props.repositoryUrl}/releases` : null));
const downloadOptions = computed(() =>
    selected.value === 'macOS'
        ? [
              { label: 'Download (Apple silicon)', href: releasesUrl.value },
              { label: 'Download (Intel chip)', href: null }
          ]
        : [
              { label: 'Download (Intel / AMD)', href: releasesUrl.value },
              { label: 'Download (Arm)', href: releasesUrl.value }
          ]
);
</script>

<template>
    <div class="site-container site-download">
        <div class="download-intro">
            <h1>{{ copy.title }}</h1>
            <p>{{ copy.intro }}</p>
        </div>
        <div class="download-content">
            <fieldset class="platform-picker">
                <legend class="visually-hidden">{{ copy.platform }}</legend>
                <label v-for="name in platformNames" :key="name">
                    <input v-model="selected" type="radio" name="platform" :value="name" />
                    <span>{{ name }}</span>
                </label>
            </fieldset>
            <section class="site-card download-card" aria-labelledby="platform-heading" aria-live="polite">
                <span
                    v-if="platformIcons[selected]"
                    class="download-platform-icon"
                    :class="platformIcons[selected]"
                    aria-hidden="true"
                />
                <h2 id="platform-heading">{{ selected }}</h2>
                <div class="download-actions" :class="{ 'download-actions-row': selected === 'Linux' }">
                    <component
                        :is="option.href ? 'a' : 'button'"
                        v-for="(option, index) in downloadOptions"
                        :key="option.label"
                        :href="option.href ?? undefined"
                        :type="option.href ? undefined : 'button'"
                        :disabled="option.href ? undefined : true"
                        class="site-button"
                        :class="index === 0 || selected === 'Linux' ? 'site-button-primary' : 'site-button-ghost'"
                    >
                        {{ option.label }}
                    </component>
                </div>
            </section>
            <section class="site-card download-source">
                <div>
                    <h2>{{ copy.sourceTitle }}</h2>
                    <p>{{ copy.sourceBody }}</p>
                </div>
                <a class="site-button site-button-outline" :href="guideUrl">
                    {{ copy.sourceLink }} <span aria-hidden="true">→</span>
                </a>
            </section>
        </div>
    </div>
</template>
