import { documentationSchema, httpRequestSchema, loadRequestSchema } from '@neowo/contracts';
import type { DocsResult, LoadResult, RequestResult } from '@neowo/contracts';
import { runLoad } from '@neowo/core';
import type { HttpTransport } from '@neowo/core';
import { renderDocumentation } from './documentation';

export function createWorkbenchHandlers(
    transport: HttpTransport,
    loadTransport: HttpTransport,
    writeDocs: (html: string) => Promise<boolean>
) {
    let sending = false;
    let loading = false;
    let exporting = false;
    return {
        async send(trusted: boolean, payload: unknown): Promise<RequestResult> {
            if (!trusted) return { ok: false, code: 'unauthorized' };
            const request = httpRequestSchema.safeParse(payload);
            if (!request.success) return { ok: false, code: 'invalid' };
            if (sending) return { ok: false, code: 'busy' };
            sending = true;
            try {
                return { ok: true, ...(await transport.send(request.data)) };
            } catch {
                return { ok: false, code: 'unavailable' };
            } finally {
                sending = false;
            }
        },
        async load(trusted: boolean, payload: unknown): Promise<LoadResult> {
            if (!trusted) return { ok: false, code: 'unauthorized' };
            const parsed = loadRequestSchema.safeParse(payload);
            if (!parsed.success) return { ok: false, code: 'invalid' };
            if (loading) return { ok: false, code: 'busy' };
            loading = true;
            try {
                const { request, count, concurrency } = parsed.data;
                return {
                    ok: true,
                    ...(await runLoad(loadTransport, request, count, concurrency, () => performance.now()))
                };
            } finally {
                loading = false;
            }
        },
        async save(trusted: boolean, payload: unknown): Promise<DocsResult> {
            if (!trusted) return { ok: false, code: 'unauthorized' };
            const parsed = documentationSchema.safeParse(payload);
            if (!parsed.success) return { ok: false, code: 'invalid' };
            if (exporting) return { ok: false, code: 'busy' };
            exporting = true;
            try {
                return (await writeDocs(renderDocumentation(parsed.data)))
                    ? { ok: true }
                    : { ok: false, code: 'cancelled' };
            } catch {
                return { ok: false, code: 'unavailable' };
            } finally {
                exporting = false;
            }
        }
    };
}
