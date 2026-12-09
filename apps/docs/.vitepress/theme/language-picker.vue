<script setup lang="ts">
import { useData } from 'vitepress';
import { computed, ref } from 'vue';
import { locales, rootLocale } from '../content/locales';
import { localeTarget, rememberLanguage } from './site-language';

const { localeIndex, page } = useData();
const current = computed(() => locales.find(({ key }) => key === localeIndex.value) ?? rootLocale);
const panel = ref<HTMLDialogElement>();
const options = computed(() =>
    locales.map((locale) => ({
        locale,
        href:
            localeTarget(locale, current.value, page.value.relativePath) ?? localeTarget(locale, rootLocale, 'index.md')
    }))
);

async function closePanel() {
    const dialog = panel.value;
    if (!dialog?.open || dialog.hasAttribute('data-closing')) return;

    dialog.setAttribute('data-closing', '');
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
    dialog.close();
    dialog.removeAttribute('data-closing');
}
</script>

<template>
    <button
        class="site-button site-button-ghost language-trigger"
        type="button"
        aria-haspopup="dialog"
        :aria-label="current.copy.docs.languages"
        @click="panel?.showModal()"
    >
        <span :lang="current.lang">{{ current.label }}</span>
        <span class="site-chevron" aria-hidden="true" />
    </button>
    <dialog ref="panel" class="language-panel" :aria-label="current.copy.docs.languages" @cancel.prevent="closePanel">
        <div class="language-panel-inner">
            <form method="dialog" class="language-panel-header" @submit.prevent="closePanel">
                <h2>{{ current.copy.docs.languages }}</h2>
                <button class="language-close" :aria-label="current.copy.docs.closeLanguages" autofocus>×</button>
            </form>
            <ul class="language-options">
                <li v-for="{ locale, href } in options" :key="locale.key">
                    <a
                        :href="href"
                        :lang="locale.lang"
                        :hreflang="locale.lang"
                        :aria-current="locale.key === current.key ? 'true' : undefined"
                        @click="
                            rememberLanguage(locale);
                            closePanel();
                        "
                    >
                        <span class="language-flag" :class="locale.flag" aria-hidden="true" />
                        <span class="language-option-label">
                            <strong>{{ locale.label }}</strong>
                            <small :lang="locale.lang === 'en-HK' ? 'zh-Hant-HK' : undefined">{{
                                locale.region
                            }}</small>
                        </span>
                    </a>
                </li>
            </ul>
        </div>
    </dialog>
</template>
