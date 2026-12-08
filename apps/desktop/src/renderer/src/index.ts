import type { DesktopApi } from '@neowo/contracts';
import { createPinia } from 'pinia';
import { createApp } from 'vue';
import App from './app.vue';
import { router } from './router';
import 'virtual:uno.css';
import './style.scss';

declare global {
    interface Window {
        neowo: DesktopApi;
    }
}

createApp(App).use(createPinia()).use(router).mount('#app');
