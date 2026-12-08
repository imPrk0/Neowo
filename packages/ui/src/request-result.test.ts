import { renderToString } from '@vue/test-utils';
import { expect, it } from 'vitest';
import RequestResult from './request-result.vue';

it('renders the HTTP status and displays a response as escaped text', async () => {
    const html = await renderToString(RequestResult, {
        props: { label: 'Response', status: 200, body: '<script>response</script>' }
    });
    expect(html).toContain('HTTP 200');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toContain('<script>');
});
