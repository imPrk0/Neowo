<script setup lang="ts">
import type { SiteCopy } from '../content/locales';

defineProps<{ copy: SiteCopy; docsUrl: string; downloadUrl: string }>();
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
    <section id="features" class="site-container site-features">
        <h2>{{ copy.home.heading }}</h2>
        <div class="site-feature-grid">
            <article v-for="(feature, index) in copy.home.features" :key="feature.title" class="site-card site-feature">
                <span class="site-feature-icon" aria-hidden="true">{{ ['⌘', '◇', '〈›'][index] }}</span>
                <h3>{{ feature.title }}</h3>
                <p>{{ feature.body }}</p>
            </article>
        </div>
    </section>
</template>
