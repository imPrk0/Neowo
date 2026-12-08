export const locales = ['en', 'zh-CN', 'zh-TW', 'ja-jp'] as const;
export type Locale = (typeof locales)[number];
