import { describe, expect, it } from 'vitest';
import { locales, resolveSiteLocale } from './locales';

describe('website language selection', () => {
    it('lists English first and sorts the remaining language tags', () => {
        expect(locales.map(({ lang }) => lang)).toEqual(['en-US', 'ja-JP', 'zh-CN', 'zh-TW']);
    });

    it.each([
        [['zh-HK'], 'zh-TW'],
        [['zh-Hant-CN'], 'zh-TW'],
        [['ZH-hant-HK'], 'zh-TW'],
        [['zh-MO'], 'zh-TW'],
        [['zh-Hans-HK'], 'zh-CN'],
        [['zh-SG'], 'zh-CN'],
        [['invalid_tag', 'fr-CA', 'ja'], 'ja-JP'],
        [['en-GB', 'ja-JP'], 'en-US'],
        [[], 'en-US']
    ])('matches %j to %s', (languages, expected) => {
        expect(resolveSiteLocale(languages).lang).toBe(expected);
    });
});
