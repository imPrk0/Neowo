import enUS from './en-us';
import jaJP from './ja-jp';
import zhCN from './zh-cn';
import zhTW from './zh-tw';

export const locales = [
    {
        key: 'root',
        lang: 'en-US',
        label: 'English',
        region: 'United States',
        flag: 'i-circle-flags-us',
        prefix: '',
        copy: enUS
    },
    {
        key: 'ja-JP',
        lang: 'ja-JP',
        label: '日本語',
        region: '日本国',
        flag: 'i-circle-flags-jp',
        prefix: '/ja-JP',
        copy: jaJP
    },
    {
        key: 'zh-CN',
        lang: 'zh-CN',
        label: '简体中文',
        region: '中国',
        flag: 'i-circle-flags-cn',
        prefix: '/zh-CN',
        copy: zhCN
    },
    {
        key: 'zh-TW',
        lang: 'zh-TW',
        label: '繁體中文',
        region: '台灣',
        flag: 'i-circle-flags-tw',
        prefix: '/zh-TW',
        copy: zhTW
    }
] as const;

export type SiteCopy = typeof enUS;
export type SiteLocale = (typeof locales)[number];

export function resolveSiteLocale(languages: readonly string[]): SiteLocale {
    for (const language of languages) {
        let locale: Intl.Locale;
        try {
            locale = new Intl.Locale(language);
        } catch {
            continue;
        }

        const { region, script } = locale.maximize();
        const regionalMatch = locales.find(({ lang }) => lang === `${locale.language}-${region}`);
        if (locale.language === 'zh') {
            if (script === 'Hant') {
                return regionalMatch?.lang !== 'zh-CN' && regionalMatch
                    ? regionalMatch
                    : (locales.find(({ lang }) => lang === 'zh-TW') ?? locales[0]);
            }
            return locales.find(({ lang }) => lang === 'zh-CN') ?? locales[0];
        }
        const languageMatch = regionalMatch ?? locales.find(({ lang }) => lang.startsWith(`${locale.language}-`));
        if (languageMatch) return languageMatch;
    }
    return locales[0];
}
