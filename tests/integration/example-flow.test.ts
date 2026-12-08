import { createMockTransport } from '@neowo/network';
import { expect, it } from 'vitest';
import { handleExample } from '../../apps/desktop/src/main/example-handler';
import { startMock } from '../../scripts/mock-server.mjs';

it('runs the success and failure examples against an isolated loopback server', async () => {
    const mock = await startMock();
    const transport = createMockTransport(mock.port);

    try {
        await expect(handleExample(true, { kind: 'success' }, transport)).resolves.toEqual({
            ok: true,
            status: 200,
            body: '{"message":"Hello from Neowo"}'
        });
        await expect(handleExample(true, { kind: 'failure' }, transport)).resolves.toEqual({
            ok: false,
            code: 'http',
            status: 503
        });
    } finally {
        await mock.close();
    }
});
