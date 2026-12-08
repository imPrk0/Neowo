const measurementId = 'G-LN1KEBH4RC';
const disableKey = `ga-disable-${measurementId}` as const;
const cookiePrefix = 'neowo';
export const analyticsPreferenceKey = 'neowo:analytics-consent:v1';

export type AnalyticsPreference = 'granted' | 'denied';

type AnalyticsWindow = Window & {
    [disableKey]?: boolean;
    dataLayer?: unknown[];
};

export function parseAnalyticsPreference(value: string | null): AnalyticsPreference | null {
    return value === 'granted' || value === 'denied' ? value : null;
}

function analyticsWindow(): AnalyticsWindow {
    return window;
}

function gtag(...command: unknown[]): void;
function gtag(): void {
    // Google processes commands as arguments objects rather than arrays.
    const target = analyticsWindow();
    target.dataLayer ??= [];
    // eslint-disable-next-line prefer-rest-params -- The Google tag expects an Arguments object.
    target.dataLayer.push(arguments);
}

export function startAnalytics(): void {
    const target = analyticsWindow();
    target[disableKey] = false;
    if (target.dataLayer) return;
    gtag('consent', 'default', {
        analytics_storage: 'granted',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', measurementId, {
        send_page_view: false,
        page_location: window.location.origin + window.location.pathname,
        page_referrer: '',
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_prefix: cookiePrefix,
        cookie_domain: 'none',
        cookie_path: '/',
        cookie_expires: 180 * 24 * 60 * 60,
        cookie_update: false
    });

    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
}

export function recordPageView(previousPage: string): string {
    const pageLocation = window.location.origin + window.location.pathname;
    if (pageLocation !== previousPage) {
        gtag('event', 'page_view', {
            send_to: measurementId,
            page_location: pageLocation,
            page_title: document.title,
            page_referrer: previousPage
        });
    }
    return pageLocation;
}

export function stopAnalytics(): void {
    analyticsWindow()[disableKey] = true;

    const clientCookie = `${cookiePrefix}_ga`;
    for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0]?.trim();
        if (name === clientCookie || name?.startsWith(`${clientCookie}_`)) {
            document.cookie = `${name}=; Max-Age=0; Path=/`;
        }
    }
}
