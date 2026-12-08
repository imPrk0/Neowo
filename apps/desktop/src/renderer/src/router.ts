import { createMemoryHistory, createRouter } from 'vue-router';
import ExampleView from './views/example-view.vue';
import RequestView from './views/request-view.vue';
import QualityView from './views/quality-view.vue';
import DocsView from './views/docs-view.vue';

export const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/', name: 'requests', component: RequestView },
        { path: '/tests', name: 'tests', component: QualityView, props: { mode: 'tests' } },
        { path: '/load', name: 'load', component: QualityView, props: { mode: 'load' } },
        { path: '/docs', name: 'docs', component: DocsView },
        { path: '/example', name: 'example', component: ExampleView }
    ]
});
