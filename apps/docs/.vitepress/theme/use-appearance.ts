import { computed, onMounted, onUnmounted, ref } from 'vue';
import { appearanceStorageKey, systemDarkQuery } from '../appearance';
import type { Appearance } from '../appearance';

export function useAppearance() {
    const preference = ref<Appearance>('auto');
    let system: MediaQueryList | undefined;

    function isDark() {
        const mode = preference.value;
        return mode === 'dark' || (mode === 'auto' && system?.matches === true);
    }

    function applyAppearance() {
        document.documentElement.classList.toggle('dark', isDark());
    }

    function transitionAppearance() {
        if (
            typeof document.startViewTransition !== 'function' ||
            matchMedia('(prefers-reduced-motion: reduce)').matches ||
            document.documentElement.classList.contains('dark') === isDark()
        ) {
            applyAppearance();
            return;
        }

        const transition = document.startViewTransition(applyAppearance);
        // A skipped transition still runs the appearance update.
        void transition.ready.catch(() => undefined);
    }

    function restoreAppearance() {
        try {
            const stored = localStorage.getItem(appearanceStorageKey);
            preference.value = stored === 'light' || stored === 'dark' ? stored : 'auto';
        } catch {
            // Keep the in-memory selection when storage is unavailable.
        }
        applyAppearance();
    }

    function syncAppearance(event: StorageEvent) {
        if (event.key === appearanceStorageKey || event.key === null) {
            restoreAppearance();
        }
    }

    onMounted(() => {
        system = matchMedia(systemDarkQuery);
        restoreAppearance();
        system.addEventListener('change', applyAppearance);
        window.addEventListener('storage', syncAppearance);
    });

    onUnmounted(() => {
        system?.removeEventListener('change', applyAppearance);
        window.removeEventListener('storage', syncAppearance);
    });

    return computed({
        get: () => preference.value,
        set(mode: Appearance) {
            preference.value = mode;
            transitionAppearance();
            try {
                localStorage.setItem(appearanceStorageKey, mode);
            } catch {
                // The selected mode still applies to this page.
            }
        }
    });
}
