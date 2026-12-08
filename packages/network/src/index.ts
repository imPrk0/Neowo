import type { ReadableStream } from 'node:stream/web';
import type { ExampleKind, ExampleTransport, HttpTransport } from '@neowo/core';
import { fetch } from 'undici';

const paths: Record<ExampleKind, string> = { success: '/example', failure: '/example/failure' };

async function readBody(stream: ReadableStream<Uint8Array> | null, limit: number) {
    if (!stream) return { body: '', bytes: 0, truncated: false };
    const reader = stream.getReader();
    const decoder = new TextDecoder();
    let bytes = 0;
    let body = '';
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) return { body: body + decoder.decode(), bytes, truncated: false };
            const remaining = limit - bytes;
            if (value.byteLength > remaining) {
                body += decoder.decode(value.subarray(0, remaining), { stream: true });
                await reader.cancel();
                return { body: body + decoder.decode(), bytes: limit, truncated: true };
            }
            bytes += value.byteLength;
            body += decoder.decode(value, { stream: true });
        }
    } finally {
        reader.releaseLock();
    }
}

export function createHttpTransport(timeout = 10_000, limit = 256 * 1024): HttpTransport {
    return {
        async send({ method, url, headers, body }) {
            const start = performance.now();
            const response = await fetch(url, {
                method,
                headers,
                ...(body ? { body } : {}),
                redirect: 'manual',
                signal: AbortSignal.timeout(timeout)
            });
            return {
                status: response.status,
                headers: [...response.headers],
                ...(await readBody(response.body, limit)),
                durationMs: performance.now() - start
            };
        }
    };
}

export function createMockTransport(port: number): ExampleTransport {
    if (!Number.isInteger(port) || port < 1024 || port > 65535) {
        throw new RangeError('The mock port is out of range.');
    }
    const transport = createHttpTransport(3000, 16_384);
    return {
        async requestExample(kind) {
            const response = await transport.send({
                method: 'GET',
                url: `http://127.0.0.1:${port}${paths[kind]}`,
                headers: [],
                body: ''
            });
            if (response.status >= 300) return { status: response.status, body: '' };
            if (response.truncated) throw new Error('The example response exceeds the size limit.');
            return { status: response.status, body: response.body };
        }
    };
}
