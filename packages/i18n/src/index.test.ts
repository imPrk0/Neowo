import { describe, expect, it } from 'vitest';
import { resolveLocale } from './index.js';

describe('locale resolution', () => {
    it.each([
        ['ZH-hant-HK', 'zh-TW'],
        ['zh-SG', 'zh-CN'],
        ['ja-JP', 'ja-jp'],
        ['fr-CA', 'en']
    ])('resolves %s to %s', (input, locale) => {
        expect(resolveLocale(input)).toBe(locale);
    });
});
