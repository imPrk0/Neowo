<script setup lang="ts">
import type { SiteCopy } from '../content/locales';

defineProps<{ copy: SiteCopy; docsUrl: string; downloadUrl: string; repositoryUrl: string | undefined }>();
</script>

<template>
    <section class="site-hero">
        <div class="site-container site-hero-inner">
            <h1>
                {{ copy.home.title }}
                <span>{{ copy.home.accent }}</span>
            </h1>
            <p>{{ copy.home.intro }}</p>
            <div class="site-hero-actions">
                <a class="site-button site-button-primary" :href="downloadUrl">
                    <span aria-hidden="true">↓</span> {{ copy.nav.download }}
                </a>
                <a class="site-button site-button-outline" :href="docsUrl">
                    {{ copy.home.readDocs }} <span aria-hidden="true">→</span>
                </a>
            </div>
            <figure class="workbench">
                <figcaption class="workbench-bar">
                    <span class="workbench-dots" aria-hidden="true"><i /><i /><i /></span>
                    <span>Neowo / {{ copy.home.preview }}</span>
                </figcaption>
                <div class="workbench-body">
                    <div class="workbench-tree">
                        <div class="workbench-label">{{ copy.home.workspace }}</div>
                        <div class="workbench-folder"><span aria-hidden="true">⌄</span> {{ copy.home.example }}</div>
                        <div class="workbench-item workbench-item-active"><code>GET</code> {{ copy.home.success }}</div>
                        <div class="workbench-item"><code>GET</code> {{ copy.home.failure }}</div>
                    </div>
                    <div class="workbench-editor">
                        <div class="workbench-label">{{ copy.home.request }}</div>
                        <div class="workbench-url">
                            <code><b>GET</b> http://127.0.0.1:8787/example</code>
                            <span aria-hidden="true">{{ copy.home.send }} →</span>
                        </div>
                        <div class="workbench-response-label">
                            <span>{{ copy.home.response }}</span>
                            <span>{{ copy.home.headers }}</span>
                            <code>200 OK</code>
                        </div>
                        <pre class="workbench-json"><code><span>{</span>
  <span class="workbench-key">"message"</span>: <span class="workbench-string">"Hello from Neowo"</span>
<span>}</span></code></pre>
                    </div>
                </div>
            </figure>
        </div>
    </section>
    <section id="features" class="site-container site-features" aria-labelledby="features-heading">
        <h2 id="features-heading">{{ copy.home.heading }}</h2>
        <div
            v-for="group in [
                { heading: copy.home.available, items: copy.home.features },
                { heading: copy.home.roadmap, items: copy.home.planned }
            ]"
            :key="group.heading"
            class="site-feature-group"
        >
            <h3>{{ group.heading }}</h3>
            <div class="site-feature-grid site-workflow-grid">
                <article v-for="feature in group.items" :key="feature.title" class="site-card site-feature">
                    <h4>{{ feature.title }}</h4>
                    <p>{{ feature.body }}</p>
                </article>
            </div>
        </div>
    </section>
    <section class="site-storage" aria-labelledby="storage-heading">
        <div class="site-container site-features">
            <h2 id="storage-heading">{{ copy.home.storageHeading }}</h2>
            <div class="site-feature-grid">
                <article v-for="option in copy.home.storage" :key="option.title" class="site-card site-feature">
                    <h3>{{ option.title }}</h3>
                    <p>{{ option.body }}</p>
                </article>
            </div>
        </div>
    </section>
    <section class="site-container site-features site-open-source" aria-labelledby="open-source-heading">
        <div>
            <h2 id="open-source-heading">{{ copy.home.openHeading }}</h2>
            <p>{{ copy.home.openBody }}</p>
        </div>
        <div v-if="repositoryUrl" class="site-source-actions">
            <a class="site-button site-button-primary" :href="repositoryUrl">{{ copy.home.source }}</a>
            <a class="site-button site-button-outline" :href="`${repositoryUrl}/blob/HEAD/LICENSE`">
                {{ copy.footer.license }}
            </a>
        </div>
    </section>
</template>
