/**
 * Locale configuration for VitePress
 * https://vitepress.dev/guide/i18n
 */

import { readPorts } from '../../../../scripts/environment.mjs';
import type { UserConfig } from 'vitepress';
import { presetIcons } from 'unocss';
import UnoCSS from 'unocss/vite';
import { locales } from '../content/locales';
import circleFlags from './icons/circle-flags.json';
import simpleIcons from './icons/simple-icons.json';

export default {
    plugins: [
        UnoCSS({
            presets: [
                presetIcons({
                    mode: 'bg',
                    collections: { 'circle-flags': () => circleFlags, 'simple-icons': () => simpleIcons }
                })
            ],
            safelist: locales.map(({ flag }) => flag)
        })
    ],
    server: {
        host: '127.0.0.1',
        strictPort: true,
        port: readPorts(process.env).docs
    }
} satisfies NonNullable<UserConfig['vite']>;
