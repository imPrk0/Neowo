<script setup lang="ts">
import type { SiteCopy } from '../content/locales';

defineProps<{ title: string; copy: SiteCopy['extensions'] }>();

const groups = [
    {
        key: 'browser',
        platforms: [
            { name: 'Safari', icon: 'i-devicon-safari' },
            { name: 'Chromium', icon: 'i-thesvg-color-chromium' },
            { name: 'Firefox', icon: 'i-devicon-firefox' }
        ]
    },
    {
        key: 'ide',
        platforms: [
            { name: 'Visual Studio Code', icon: 'i-devicon-vscode', website: 'https://code.visualstudio.com/' },
            { name: 'JetBrains IDEs', icon: 'i-selfhst-jetbrains', website: 'https://www.jetbrains.com/' }
        ]
    }
] as const;
</script>

<template>
    <div class="site-container site-download">
        <div class="download-intro">
            <h1>{{ title }}</h1>
        </div>
        <div class="download-content extensions-grid">
            <section
                v-for="group in groups"
                :key="group.key"
                class="site-card extensions-group"
                :aria-labelledby="`extensions-${group.key}`"
            >
                <h2 :id="`extensions-${group.key}`">{{ copy[group.key] }}</h2>
                <ul class="extensions-list" role="list">
                    <li v-for="platform in group.platforms" :key="platform.name">
                        <a
                            v-if="'website' in platform"
                            class="extension-icon"
                            :class="platform.icon"
                            :href="platform.website"
                            :aria-label="platform.name"
                        />
                        <span v-else class="extension-icon" :class="platform.icon" aria-hidden="true" />
                        <span class="extension-name">{{ platform.name }}</span>
                        <span class="extension-status">{{ copy.unavailable }}</span>
                    </li>
                </ul>
            </section>
        </div>
    </div>
</template>

<style scoped>
.extensions-grid {
    grid-template-columns: minmax(0, 1fr);
}

.extensions-group {
    padding: clamp(1.15rem, 3vw, 1.75rem);
}

.extensions-group h2 {
    margin-bottom: 0.75rem;
    font-size: 1.35rem;
    font-weight: var(--heading-weight);
    line-height: var(--heading-leading);
    letter-spacing: var(--heading-tracking);
}

.extensions-list li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem 0.75rem;
    min-height: 3.65rem;
    padding-block: 0.7rem;
    border-top: 1px solid var(--border);
}

.extension-icon {
    flex: none;
    font-size: 1.4rem;
}

.extension-name {
    font-weight: 600;
}

.extension-status {
    margin-inline-start: auto;
    color: var(--muted-foreground);
    font-size: 0.875rem;
}

@media (min-width: 46rem) {
    .extensions-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}
</style>
