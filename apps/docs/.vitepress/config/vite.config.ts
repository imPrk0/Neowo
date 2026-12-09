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
import devicon from './icons/devicon.json';
import flatColorIcons from './icons/flat-color-icons.json';
import fontisto from './icons/fontisto.json';
import logos from './icons/logos.json';
import selfhst from './icons/selfhst.json';
import thesvgColor from './icons/thesvg-color.json';

export default {
    plugins: [
        UnoCSS({
            presets: [
                presetIcons({
                    mode: 'bg',
                    collections: {
                        'circle-flags': () => circleFlags,
                        devicon: () => devicon,
                        'flat-color-icons': () => flatColorIcons,
                        fontisto: () => fontisto,
                        logos: () => logos,
                        selfhst: () => selfhst,
                        'thesvg-color': () => thesvgColor
                    }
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
