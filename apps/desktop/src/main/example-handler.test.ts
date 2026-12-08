import { describe, expect, it, vi } from 'vitest';
import { handleExample } from './example-handler';

describe('example IPC handler', () => {
    it('rejects untrusted senders and unrecognized payloads before using the transport', async () => {
        const transport = { requestExample: vi.fn() };

        await expect(handleExample(false, { kind: 'success' }, transport)).resolves.toEqual({
            ok: false,
            code: 'unauthorized'
        });
        await expect(
            handleExample(true, { kind: 'success', url: 'https://example.invalid' }, transport)
        ).resolves.toEqual({
            ok: false,
            code: 'invalid'
        });
        await expect(handleExample(true, { kind: 'unknown' }, transport)).resolves.toEqual({
            ok: false,
            code: 'invalid'
        });
        expect(transport.requestExample).not.toHaveBeenCalled();
    });

    it('returns a stable error when the transport throws', async () => {
        const transport = { requestExample: vi.fn().mockRejectedValue(new Error('internal details')) };
        await expect(handleExample(true, { kind: 'success' }, transport)).resolves.toEqual({
            ok: false,
            code: 'unavailable'
        });
    });
});
