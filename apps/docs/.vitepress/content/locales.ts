import enInternational from './en-international';
import enUS from './en-us';
import jaJP from './ja-jp';
import koKR from './ko-kr';
import msMY from './ms-my';
import yueCN from './yue-cn';
import yueHK from './yue-hk';
import zhCN from './zh-cn';
import zhHK from './zh-hk';
import zhTW from './zh-tw';

export type SiteCopy = typeof enUS;

function regionalLocale<const Tag extends string>(
    lang: Tag,
    label: string,
    region: string,
    flag: string,
    copy: SiteCopy
) {
    return {
        key: lang,
        lang,
        languageTag: lang === 'en-UK' ? 'en-GB' : lang,
        label,
        region,
        flag: `i-circle-flags-${flag}`,
        prefix: `/${lang}`,
        copy
    };
}

export const rootLocale = {
    key: 'root',
    lang: 'en-US',
    languageTag: 'en-US',
    label: 'English',
    region: 'United States',
    flag: 'i-circle-flags-us',
    prefix: '',
    copy: enUS
} as const;

const hongKong = '香港特别行政区';
const cantoneseChina = regionalLocale('yue-CN', '广东话', '中国', 'cn', yueCN);
const cantoneseHongKong = regionalLocale('yue-HK', '廣東話', hongKong, 'hk', yueHK);
const chineseChina = regionalLocale('zh-CN', '简体中文', '中国', 'cn', zhCN);
const chineseHongKong = regionalLocale('zh-HK', '繁體中文', hongKong, 'hk', zhHK);
const chineseSingapore = regionalLocale('zh-SG', '简体中文', '新加坡', 'sg', zhCN);
const chineseTaiwan = regionalLocale('zh-TW', '繁體中文', '台灣', 'tw', zhTW);

export const locales = [
    regionalLocale('en-HK', 'English', hongKong, 'hk', enInternational),
    regionalLocale('en-SG', 'English', 'Singapore', 'sg', enInternational),
    regionalLocale('en-UK', 'English', 'United Kingdom', 'gb', enInternational),
    rootLocale,
    regionalLocale('ja-JP', '日本語', '日本国', 'jp', jaJP),
    regionalLocale('ko-KR', '한국어', '대한민국', 'kr', koKR),
    regionalLocale('ms-MY', 'Bahasa Melayu', 'Malaysia', 'my', msMY),
    cantoneseChina,
    cantoneseHongKong,
    chineseChina,
    chineseHongKong,
    chineseSingapore,
    chineseTaiwan
] as const;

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
        if (locale.language === 'zh') {
            if (script === 'Hant') return region === 'HK' ? chineseHongKong : chineseTaiwan;
            return region === 'SG' ? chineseSingapore : chineseChina;
        }
        if (locale.language === 'yue') {
            if (region === 'CN') return cantoneseChina;
            return region === 'HK' || script === 'Hant' ? cantoneseHongKong : cantoneseChina;
        }
        // Intl.Locale canonicalizes UK to GB. The site keeps en-UK as a route key.
        const tag = locale.language === 'en' && region === 'GB' ? 'en-UK' : `${locale.language}-${region}`;
        const regionalMatch = locales.find(({ lang }) => lang === tag);
        if (regionalMatch) return regionalMatch;
        if (locale.language === 'en') return rootLocale;
        const languageMatch = locales.find(({ lang }) => lang.startsWith(`${locale.language}-`));
        if (languageMatch) return languageMatch;
    }
    return rootLocale;
}
