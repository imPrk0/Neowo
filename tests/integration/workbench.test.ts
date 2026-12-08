import { createHttpTransport } from '@neowo/network';
import { expect, it, vi } from 'vitest';
import { createWorkbenchHandlers } from '../../apps/desktop/src/main/workbench-handlers';
import { startMock } from '../../scripts/mock-server.mjs';

it('runs HTTP requests and a bounded loopback load test through validated handlers', async () => {
    const mock = await startMock();
    const request = { method: 'GET', url: `http://127.0.0.1:${mock.port}/example`, headers: [], body: '' };
    const handlers = createWorkbenchHandlers(createHttpTransport(), createHttpTransport(), vi.fn());

    try {
        await expect(handlers.send(false, request)).resolves.toEqual({ ok: false, code: 'unauthorized' });
        for (const url of ['not a URL', 'file:///tmp/example', `http://name:secret@127.0.0.1:${mock.port}/example`]) {
            await expect(handlers.send(true, { ...request, url })).resolves.toEqual({ ok: false, code: 'invalid' });
        }
        await expect(handlers.send(true, request)).resolves.toMatchObject({
            ok: true,
            status: 200,
            body: '{"message":"Hello from Neowo"}',
            truncated: false
        });
        await expect(handlers.send(true, { ...request, url: `${request.url}/failure` })).resolves.toMatchObject({
            ok: true,
            status: 503,
            body: '{"error":"unavailable"}'
        });
        await expect(handlers.load(true, { request, count: 41, concurrency: 2 })).resolves.toEqual({
            ok: false,
            code: 'invalid'
        });
        await expect(
            handlers.load(true, { request: { ...request, url: 'https://example.com' }, count: 2, concurrency: 1 })
        ).resolves.toEqual({ ok: false, code: 'invalid' });
        await expect(handlers.load(true, { request, count: 5, concurrency: 2 })).resolves.toMatchObject({
            ok: true,
            count: 5,
            failed: 0
        });
        await expect(
            handlers.load(true, { request: { ...request, url: `${request.url}/failure` }, count: 3, concurrency: 2 })
        ).resolves.toMatchObject({ ok: true, count: 3, failed: 3 });
    } finally {
        await mock.close();
    }
});

it('passes escaped, static HTML to the selected save destination', async () => {
    const write = vi.fn<(html: string) => Promise<boolean>>(async () => true);
    const handlers = createWorkbenchHandlers(createHttpTransport(), createHttpTransport(), write);
    const payload = {
        locale: 'en',
        title: 'Example & local',
        entries: [{ name: '<First>', method: 'GET', path: '/example', description: '<script>bad()</script>' }]
    };
    await expect(
        handlers.save(true, { ...payload, entries: [{ ...payload.entries[0], path: '/example?token=secret' }] })
    ).resolves.toEqual({ ok: false, code: 'invalid' });
    expect(write).not.toHaveBeenCalled();
    await expect(handlers.save(true, payload)).resolves.toEqual({ ok: true });
    expect(write).toHaveBeenCalledWith(expect.stringContaining('Example &amp; local'));
    expect(write).toHaveBeenCalledWith(expect.stringContaining('&lt;script&gt;bad()&lt;/script&gt;'));
    expect(write).toHaveBeenCalledWith(expect.stringContaining('GET /example'));
    expect(write.mock.calls[0]?.[0]).not.toContain('<script>');
});
