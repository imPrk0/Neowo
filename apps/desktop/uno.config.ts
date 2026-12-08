import { defineConfig, presetIcons, presetWind3 } from 'unocss';

export default defineConfig({
    presets: [
        presetWind3(),
        presetIcons({
            collections: { lucide: () => import('@iconify-json/lucide/icons.json').then((module) => module.default) }
        })
    ],
    theme: {
        colors: {
            background: 'var(--background)',
            foreground: 'var(--foreground)',
            muted: 'var(--muted)',
            'muted-foreground': 'var(--muted-foreground)',
            border: 'var(--border)',
            accent: 'var(--accent)',
            'accent-foreground': 'var(--accent-foreground)',
            primary: 'var(--primary)',
            'primary-foreground': 'var(--primary-foreground)'
        }
    },
    shortcuts: {
        'button-ui': 'inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap',
        'icon-ui': 'inline-block shrink-0 h-4 w-4',
        'label-ui': 'text-xs font-semibold text-muted-foreground'
    }
});
