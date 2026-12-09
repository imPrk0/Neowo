<script setup lang="ts">
import { useData } from 'vitepress';
import type { DefaultTheme as DefaultThemeConfig } from 'vitepress';
import { onMounted } from 'vue';
import DefaultTheme, { VPSocialLinks } from 'vitepress/theme-without-fonts';
import AnalyticsConsent from './analytics-consent.vue';
import AppearanceToggle from './appearance-toggle.vue';
import MarketingLayout from './marketing-layout.vue';
import { useAppearance } from './use-appearance';

import LanguagePicker from './language-picker.vue';
import { redirectToPreferredLanguage } from './site-language';

const { frontmatter, localeIndex, page, theme } = useData<DefaultThemeConfig.Config>();
onMounted(() => {
    if (localeIndex.value === 'root') redirectToPreferredLanguage(page.value.relativePath);
});
const appearance = useAppearance();
</script>

<template>
    <AnalyticsConsent v-slot="{ ready, label, openSettings }">
        <MarketingLayout
            v-if="
                frontmatter.layout === 'marketing-home' ||
                frontmatter.layout === 'marketing-download' ||
                frontmatter.layout === 'marketing-extensions' ||
                frontmatter.layout === 'marketing-page'
            "
            v-model:appearance="appearance"
        >
            <template #footer-settings>
                <button v-if="ready" id="cookie-settings" class="cookie-settings" type="button" @click="openSettings">
                    {{ label }}
                </button>
            </template>
        </MarketingLayout>
        <div v-else class="neowo-docs">
            <DefaultTheme.Layout>
                <template #nav-bar-content-after>
                    <LanguagePicker />
                    <AppearanceToggle v-model="appearance" />
                    <div v-if="theme.socialLinks?.length" class="docs-nav-socials">
                        <VPSocialLinks :links="theme.socialLinks" />
                    </div>
                </template>
                <template #layout-bottom>
                    <footer v-if="ready" class="docs-cookie-footer">
                        <button id="cookie-settings" class="cookie-settings" type="button" @click="openSettings">
                            {{ label }}
                        </button>
                    </footer>
                </template>
            </DefaultTheme.Layout>
        </div>
    </AnalyticsConsent>
</template>

<style scoped>
.docs-cookie-footer {
    padding: 1rem;
    text-align: center;
    border-top: 1px solid var(--border);
}

.cookie-settings {
    color: var(--muted-foreground);
    text-decoration: underline;
}
</style>
