import { withBase } from 'vitepress';
import { locales, resolveSiteLocale, rootLocale } from '../content/locales';
import type { SiteLocale } from '../content/locales';

const preferenceKey = 'neowo-site-language';
const pages = new Set(Object.keys(import.meta.glob('../../**/*.md')));

export function localeTarget(option: SiteLocale, source: SiteLocale, relativePath: string) {
    const path = relativePath.slice(source.prefix.length).replace(/^\//, '');
    const translated = `${option.prefix}/${path}`;
    if (!pages.has(`../..${translated}`)) return;
    return withBase(translated.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, ''));
}

export function rememberLanguage(option: SiteLocale) {
    try {
        localStorage.setItem(preferenceKey, option.lang);
    } catch {
        // The language link still works without storage.
    }
}

export function redirectToPreferredLanguage(relativePath: string) {
    let saved: string | null = null;
    try {
        saved = localStorage.getItem(preferenceKey);
    } catch {
        // Browser language negotiation can still run without storage.
    }
    const savedTag = saved === 'en-UK' ? 'en-GB' : saved;
    const preferred = locales.find(({ lang }) => lang === savedTag) ?? resolveSiteLocale(navigator.languages);
    if (preferred.key === 'root') return;
    const target = localeTarget(preferred, rootLocale, relativePath);
    if (target) location.replace(target + location.search + location.hash);
}
