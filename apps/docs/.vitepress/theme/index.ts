import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import Layout from './site-layout.vue';
import './tokens.css';
import './docs.css';
import './marketing.css';
import './language-picker.css';
import 'virtual:uno.css';

export default { extends: DefaultTheme, Layout } satisfies Theme;
