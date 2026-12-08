import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseAnalyticsPreference, recordPageView, startAnalytics, stopAnalytics } from './analytics';

function mockBrowser() {
    const browser: {
        location: { origin: string; pathname: string; search: string; hash: string };
        dataLayer?: IArguments[];
        'ga-disable-G-LN1KEBH4RC': boolean;
    } = {
        location: { origin: 'https://example.test', pathname: '/docs/', search: '?secret=test', hash: '#heading' },
        'ga-disable-G-LN1KEBH4RC': false
    };
    const script = { async: false, src: '' };
    const expireCookie = vi.fn();
    const document = {
        title: 'Documentation',
        get cookie() {
            return 'neowo_ga=id; neowo_ga_session=session; appearance=dark';
        },
        set cookie(value: string) {
            expireCookie(value);
        },
        createElement: vi.fn(() => script),
        head: { append: vi.fn() }
    };
    vi.stubGlobal('window', browser);
    vi.stubGlobal('document', document);
    return { browser, document, script, expireCookie };
}

afterEach(() => vi.unstubAllGlobals());

describe('website analytics', () => {
    it('only recognizes an explicit saved choice', () => {
        expect(parseAnalyticsPreference(null)).toBeNull();
        expect(parseAnalyticsPreference('true')).toBeNull();
        expect(parseAnalyticsPreference('denied')).toBe('denied');
        expect(parseAnalyticsPreference('granted')).toBe('granted');
    });

    it('loads the tag once and records each distinct path without query strings or fragments', () => {
        const { browser, document, script } = mockBrowser();
        startAnalytics();
        startAnalytics();
        const currentPage = recordPageView('');
        recordPageView(currentPage);
        browser.location.pathname = '/docs/local-request';
        recordPageView(currentPage);

        expect(document.head.append).toHaveBeenCalledExactlyOnceWith(script);
        expect(script.src).toBe('https://www.googletagmanager.com/gtag/js?id=G-LN1KEBH4RC');
        expect(browser.dataLayer?.map((entry) => Array.from(entry))).toMatchObject([
            ['consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied' }],
            ['js', expect.any(Date)],
            ['config', 'G-LN1KEBH4RC', { send_page_view: false, page_location: 'https://example.test/docs/' }],
            ['event', 'page_view', { page_location: 'https://example.test/docs/', page_referrer: '' }],
            [
                'event',
                'page_view',
                {
                    page_location: 'https://example.test/docs/local-request',
                    page_referrer: 'https://example.test/docs/'
                }
            ]
        ]);
    });

    it('disables the tag and expires only the analytics cookies on withdrawal', () => {
        const { browser, document, expireCookie } = mockBrowser();
        stopAnalytics();

        expect(browser['ga-disable-G-LN1KEBH4RC']).toBe(true);
        expect(document.head.append).not.toHaveBeenCalled();
        expect(expireCookie.mock.calls).toEqual([
            ['neowo_ga=; Max-Age=0; Path=/'],
            ['neowo_ga_session=; Max-Age=0; Path=/']
        ]);
    });
});
