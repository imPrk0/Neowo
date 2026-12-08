import { isOneOf } from '@neowo/utils';

import { locales } from './locale.js';
import type { Locale } from './locale.js';

export { locales } from './locale.js';
export type { Locale } from './locale.js';

export const localeLabels: Record<Locale, string> = {
    en: 'English',
    'zh-CN': '简体中文',
    'zh-TW': '繁體中文',
    'ja-jp': '日本語'
};

const english = {
    title: 'Neowo',
    example: 'Local request example',
    locale: 'Language',
    success: 'Send successful request',
    failure: 'Send failing request',
    pending: 'Sending request…',
    response: 'Response',
    httpError: 'The mock server returned an HTTP error.',
    requestError: 'The request was rejected.',
    unavailable: 'The mock server is unavailable. Start it with pnpm mock.'
};

export const messages: Record<Locale, typeof english> = {
    en: english,
    'zh-CN': {
        title: 'Neowo',
        example: '本地请求示例',
        locale: '语言',
        success: '发送成功请求',
        failure: '发送失败请求',
        pending: '正在发送请求…',
        response: '响应',
        httpError: '模拟服务器返回了 HTTP 错误。',
        requestError: '请求被拒绝。',
        unavailable: '无法连接模拟服务器。请运行 pnpm mock 启动服务器。'
    },
    'zh-TW': {
        title: 'Neowo',
        example: '本機請求範例',
        locale: '語言',
        success: '傳送成功請求',
        failure: '傳送失敗請求',
        pending: '正在傳送請求…',
        response: '回應',
        httpError: '模擬伺服器傳回了 HTTP 錯誤。',
        requestError: '請求遭到拒絕。',
        unavailable: '無法連線至模擬伺服器。請執行 pnpm mock 啟動伺服器。'
    },
    'ja-jp': {
        title: 'Neowo',
        example: 'ローカルリクエストの例',
        locale: '言語',
        success: '成功するリクエストを送信',
        failure: '失敗するリクエストを送信',
        pending: 'リクエストを送信中…',
        response: 'レスポンス',
        httpError: 'モックサーバーから HTTP エラーが返されました。',
        requestError: 'リクエストが拒否されました。',
        unavailable: 'モックサーバーに接続できません。pnpm mock で起動してください。'
    }
};

export function resolveLocale(value: string): Locale {
    if (isOneOf(locales, value)) {
        return value;
    }
    const language = value.toLowerCase();
    if (/^zh-(?:hant|tw|hk|mo)(?:-|$)/.test(language)) {
        return 'zh-TW';
    }
    if (/^zh(?:-|$)/.test(language)) {
        return 'zh-CN';
    }
    return /^ja(?:-|$)/.test(language) ? 'ja-jp' : 'en';
}

export { workbenchMessages } from './workbench.js';
