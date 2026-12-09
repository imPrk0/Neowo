import { describe, expect, it } from 'vitest';
import { locales, resolveSiteLocale } from './locales';

describe('website language selection', () => {
    it('sorts all language codes alphabetically', () => {
        expect(locales.map(({ lang }) => lang)).toEqual([
            'en-GB',
            'en-HK',
            'en-SG',
            'en-US',
            'ja-JP',
            'ko-KR',
            'ms-MY',
            'yue-CN',
            'yue-HK',
            'zh-CN',
            'zh-HK',
            'zh-SG',
            'zh-TW'
        ]);
    });

    it('uses the requested region name for every Hong Kong entry', () => {
        expect(locales.filter(({ lang }) => lang.endsWith('-HK')).map(({ region }) => region)).toEqual([
            '香港特別行政區',
            '香港特別行政區',
            '香港特別行政區'
        ]);
    });

    it.each([
        [['zh-HK'], 'zh-HK'],
        [['zh-Hant-CN'], 'zh-TW'],
        [['ZH-hant-HK'], 'zh-HK'],
        [['zh-MO'], 'zh-TW'],
        [['zh-Hans-HK'], 'zh-CN'],
        [['zh-SG'], 'zh-SG'],
        [['zh-Hant-SG'], 'zh-TW'],
        [['yue-HK'], 'yue-HK'],
        [['yue-CN'], 'yue-CN'],
        [['yue-Hans-CN'], 'yue-CN'],
        [['yue-Hant-HK'], 'yue-HK'],
        [['yue'], 'yue-HK'],
        [['en-HK'], 'en-HK'],
        [['en-SG'], 'en-SG'],
        [['en-GB', 'ja-JP'], 'en-GB'],
        [['en-UK'], 'en-GB'],
        [['en-AU'], 'en-US'],
        [['ko'], 'ko-KR'],
        [['ms'], 'ms-MY'],
        [['invalid_tag', 'fr-CA', 'ja'], 'ja-JP'],
        [[], 'en-US']
    ])('matches %j to %s', (languages, expected) => {
        expect(resolveSiteLocale(languages).lang).toBe(expected);
    });
});
