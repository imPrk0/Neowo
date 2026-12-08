import { computed, ref } from 'vue';
import { messages, resolveLocale, workbenchMessages } from '@neowo/i18n';

const locale = ref(resolveLocale(navigator.language));
const text = computed(() => ({ ...messages[locale.value], ...workbenchMessages[locale.value] }));

export function useLocale() {
    return { locale, text };
}
