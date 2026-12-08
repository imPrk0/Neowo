import { exampleRequestSchema } from '@neowo/contracts';
import type { ExampleResult } from '@neowo/contracts';
import { runExample } from '@neowo/core';
import type { ExampleTransport } from '@neowo/core';

export async function handleExample(
    trusted: boolean,
    payload: unknown,
    transport: ExampleTransport
): Promise<ExampleResult> {
    if (!trusted) {
        return { ok: false, code: 'unauthorized' };
    }
    const request = exampleRequestSchema.safeParse(payload);
    if (!request.success) {
        return { ok: false, code: 'invalid' };
    }

    try {
        const { status, body } = await runExample(transport, request.data.kind);
        return status >= 200 && status < 300 ? { ok: true, status, body } : { ok: false, code: 'http', status };
    } catch {
        return { ok: false, code: 'unavailable' };
    }
}
