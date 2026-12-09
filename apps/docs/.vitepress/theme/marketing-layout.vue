<script setup lang="ts">
import { Content, useData, withBase } from 'vitepress';
import type { DefaultTheme } from 'vitepress';
import { VPSocialLinks } from 'vitepress/theme-without-fonts';
import { computed } from 'vue';
import type { Appearance } from '../appearance';
import { locales, rootLocale } from '../content/locales';
import AppearanceToggle from './appearance-toggle.vue';
import DownloadPage from './download-page.vue';
import ExtensionsPage from './extensions-page.vue';
import HomePage from './home-page.vue';
import LanguagePicker from './language-picker.vue';

const appearance = defineModel<Appearance>('appearance', { required: true });
const { frontmatter, localeIndex, page, theme } = useData<DefaultTheme.Config & { repositoryUrl?: string }>();
const locale = computed(() => locales.find(({ key }) => key === localeIndex.value) ?? rootLocale);
const copy = computed(() => locale.value.copy);
const relativePath = computed(() =>
    page.value.relativePath
        .slice(locale.value.prefix.length)
        .replace(/^\//, '')
        .replace(/(^|\/)index\.md$/, '$1')
        .replace(/\.md$/, '')
);
const isHome = computed(() => frontmatter.value.layout === 'marketing-home');
const isDownload = computed(() => frontmatter.value.layout === 'marketing-download');
const isExtensions = computed(() => frontmatter.value.layout === 'marketing-extensions');
const siteUrl = (path: string) => withBase(`${locale.value.prefix}/${path}`);
const footerGroups = computed(() => {
    const { product, nav, docs, footer } = copy.value;
    const repository = theme.value.repositoryUrl;
    return [
        {
            title: product,
            links: [
                { label: footer.features, href: siteUrl('#features') },
                { label: nav.download, href: siteUrl('download') },
                { label: nav.about, href: siteUrl('about') }
            ]
        },
        {
            title: footer.resources,
            links: [
                { label: nav.docs, href: siteUrl('docs/') },
                { label: docs.example, href: siteUrl('docs/local-request') }
            ]
        },
        {
            title: footer.community,
            links: [
                ...(repository
                    ? [
                          { label: 'GitHub', href: repository },
                          { label: footer.contribute, href: `${repository}/blob/HEAD/CONTRIBUTING.md` },
                          { label: footer.reportIssue, href: `${repository}/issues` }
                      ]
                    : []),
                { label: nav.conduct, href: siteUrl('code-of-conduct') }
            ]
        },
        {
            title: footer.legal,
            links: [
                { label: nav.privacy, href: siteUrl('privacy') },
                { label: footer.iconCredits, href: withBase('/platform-icons.LICENSE.txt') },
                ...(repository ? [{ label: footer.license, href: `${repository}/blob/HEAD/LICENSE` }] : [])
            ]
        }
    ];
});
</script>

<template>
    <div class="marketing">
        <a class="site-skip" href="#main-content">{{ copy.docs.skip }}</a>
        <header class="site-header">
            <div class="site-container site-header-inner">
                <a class="site-brand" :href="siteUrl('')" :aria-current="isHome ? 'page' : undefined">
                    <img class="site-mark" :src="withBase('/neowo-icon.png')" alt="" width="29" height="29" />
                    Neowo
                </a>
                <nav class="site-nav" :aria-label="copy.product">
                    <a :href="siteUrl('docs/')">
                        {{ copy.nav.docs }}
                    </a>
                    <a :href="siteUrl('extensions')" :aria-current="isExtensions ? 'page' : undefined">
                        {{ copy.nav.extensions }}
                    </a>
                    <a :href="siteUrl('about')" :aria-current="relativePath === 'about' ? 'page' : undefined">
                        {{ copy.nav.about }}
                    </a>
                </nav>
                <div class="site-controls">
                    <LanguagePicker />
                    <AppearanceToggle v-model="appearance" />
                    <a
                        class="site-button site-button-primary site-nav-download"
                        :href="siteUrl('download')"
                        :aria-current="isDownload ? 'page' : undefined"
                    >
                        {{ copy.nav.download }}
                    </a>
                </div>
            </div>
        </header>
        <main id="main-content" class="site-main" tabindex="-1">
            <HomePage
                v-if="isHome"
                :copy="copy"
                :docs-url="siteUrl('docs/')"
                :download-url="siteUrl('download')"
                :repository-url="theme.repositoryUrl"
            />
            <DownloadPage
                v-else-if="isDownload"
                :copy="copy.download"
                :guide-url="siteUrl('docs/local-request')"
                :repository-url="theme.repositoryUrl ?? null"
            />
            <ExtensionsPage v-else-if="isExtensions" :title="copy.nav.extensions" :copy="copy.extensions" />
            <article v-else class="site-container site-prose vp-doc">
                <Content />
                <p v-if="relativePath === 'code-of-conduct' && theme.repositoryUrl">
                    <a :href="`${theme.repositoryUrl}/blob/HEAD/CODE_OF_CONDUCT.md`">{{ copy.sourcePolicy }}</a>
                </p>
            </article>
        </main>
        <footer class="site-footer">
            <div class="site-container">
                <div class="site-footer-inner">
                    <div class="site-footer-brand">
                        <a class="site-brand" :href="siteUrl('')">
                            <img class="site-mark" :src="withBase('/neowo-icon.png')" alt="" width="29" height="29" />
                            Neowo
                        </a>

                        <p>
                            {{ copy.description }}
                        </p>

                        <p>
                            <a href="https://github.com/imPrk0/Neowo/blob/main/LICENSE" target="_blank">
                                {{ copy.footer.license }}
                            </a>
                        </p>
                    </div>
                    <nav
                        v-for="group in footerGroups"
                        :key="group.title"
                        class="site-footer-links"
                        :aria-label="group.title"
                    >
                        <h2>{{ group.title }}</h2>
                        <ul>
                            <li v-for="link in group.links" :key="link.href">
                                <a :href="link.href">{{ link.label }}</a>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div class="site-footer-bottom">
                    <p>
                        Copyright&nbsp;&copy;&nbsp;2026-{{ new Date().getFullYear() }}
                        <a href="https://www.neowoapp.com">Neowo</a>&nbsp;All&nbsp;Rights&nbsp;Reserved.
                    </p>

                    <slot name="footer-settings" />
                    <VPSocialLinks class="site-footer-socials" :links="theme.socialLinks" />
                </div>
            </div>
        </footer>
    </div>
</template>
