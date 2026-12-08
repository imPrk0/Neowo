<script setup lang="ts">
import { useData } from 'vitepress';
import type { DefaultTheme as DefaultThemeConfig } from 'vitepress';
import { onMounted } from 'vue';
import DefaultTheme, { VPSocialLinks } from 'vitepress/theme-without-fonts';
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
    <MarketingLayout
        v-if="
            frontmatter.layout === 'marketing-home' ||
            frontmatter.layout === 'marketing-download' ||
            frontmatter.layout === 'marketing-page'
        "
        v-model:appearance="appearance"
    />
    <div v-else class="neowo-docs">
        <DefaultTheme.Layout>
            <template #nav-bar-content-after>
                <LanguagePicker />
                <AppearanceToggle v-model="appearance" />
                <div v-if="theme.socialLinks?.length" class="docs-nav-socials">
                    <VPSocialLinks :links="theme.socialLinks" />
                </div>
            </template>
        </DefaultTheme.Layout>
    </div>
</template>
