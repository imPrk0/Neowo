export const appearanceStorageKey = 'vitepress-theme-appearance';
export const systemDarkQuery = '(prefers-color-scheme: dark)';
export type Appearance = 'auto' | 'light' | 'dark';

// Apply the saved preference before the stylesheet paints.
export const appearanceScript = `(() => {
    let preference;
    try { preference = localStorage.getItem('${appearanceStorageKey}'); } catch {}
    const dark = preference === 'dark' || (preference !== 'light' && matchMedia('${systemDarkQuery}').matches);
    document.documentElement.classList.toggle('dark', dark);
})();`;
