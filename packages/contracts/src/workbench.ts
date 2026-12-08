import { z } from 'zod';

export const WORKBENCH_CHANNELS = {
    request: 'neowo:send-request',
    load: 'neowo:run-load',
    docs: 'neowo:save-docs',
    mock: 'neowo:get-mock-url'
} as const;

export const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'] as const;
const methodSchema = z.enum(httpMethods);
const headerName = /^[!#$%&'*+.^_`|~\dA-Za-z-]+$/;
const headerValue = /^[\t\x20-\x7e\x80-\xff]*$/;
const headerSchema = z.tuple([z.string().max(128).regex(headerName), z.string().max(8192).regex(headerValue)]);
const controlledHeader = /^(?:host|content-length|transfer-encoding|connection|upgrade|proxy-.*)$/i;
const MAX_REQUEST_BODY = 256 * 1024;

export const requestDraftSchema = z.strictObject({
    name: z.string().trim().min(1).max(120),
    method: methodSchema,
    url: z.string().max(4096),
    headers: z.array(headerSchema).max(40),
    body: z.string().max(MAX_REQUEST_BODY),
    description: z.string().max(4000)
});

export const httpRequestSchema = requestDraftSchema
    .pick({ method: true, headers: true, body: true })
    .extend({
        url: z
            .url({ protocol: /^https?$/ })
            .max(4096)
            .refine((value) => {
                const url = URL.parse(value);
                return !!url && !url.username && !url.password;
            })
    })
    .refine(({ method, body }) => !body || (method !== 'GET' && method !== 'HEAD'))
    .refine(({ headers }) => headers.every(([name]) => !controlledHeader.test(name)));

export const loadRequestSchema = z.strictObject({
    request: httpRequestSchema.refine(
        ({ method, url }) =>
            (method === 'GET' || method === 'HEAD') && ['127.0.0.1', '[::1]'].includes(URL.parse(url)?.hostname ?? '')
    ),
    count: z.number().int().min(1).max(40),
    concurrency: z.number().int().min(1).max(4)
});

export const responseContentTypes = ['application/json', 'text/plain', 'application/xml', 'text/html'] as const;
export const expectedResponseSchema = z.strictObject({
    name: z.string().trim().max(120).optional(),
    status: z.number().int().min(100).max(599),
    contentType: z.enum(responseContentTypes),
    body: z.string().max(8192)
});

export const documentationSchema = z.strictObject({
    locale: z.enum(['en', 'zh-CN', 'zh-TW', 'ja-jp']),
    title: z.string().trim().min(1).max(120),
    entries: z
        .array(
            requestDraftSchema.pick({ name: true, method: true, description: true }).extend({
                responses: z.array(expectedResponseSchema).max(6).optional(),
                path: z
                    .string()
                    .max(4096)
                    .regex(/^\/[^?#]*$/)
            })
        )
        .min(1)
        .max(100)
});

const failureSchema = z.strictObject({
    ok: z.literal(false),
    code: z.enum(['unauthorized', 'invalid', 'unavailable', 'busy', 'cancelled'])
});

export const requestResultSchema = z.union([
    failureSchema,
    z.strictObject({
        ok: z.literal(true),
        status: z.number().int().min(100).max(599),
        durationMs: z.number().nonnegative(),
        bytes: z.number().int().nonnegative(),
        truncated: z.boolean(),
        headers: z.array(z.tuple([z.string(), z.string()])),
        body: z.string()
    })
]);

export const loadResultSchema = z.union([
    failureSchema,
    z.strictObject({
        ok: z.literal(true),
        count: z.number().int().positive(),
        failed: z.number().int().nonnegative(),
        durationMs: z.number().nonnegative(),
        p95Ms: z.number().nonnegative(),
        requestsPerSecond: z.number().nonnegative()
    })
]);

export const docsResultSchema = z.union([failureSchema, z.strictObject({ ok: z.literal(true) })]);
export const mockUrlSchema = z.url({ protocol: /^http$/, hostname: /^127\.0\.0\.1$/ });

export type RequestDraft = z.infer<typeof requestDraftSchema>;
export type HttpRequest = z.infer<typeof httpRequestSchema>;
export type LoadRequest = z.infer<typeof loadRequestSchema>;
export type ExpectedResponse = z.infer<typeof expectedResponseSchema>;
export type Documentation = z.infer<typeof documentationSchema>;
export type RequestResult = z.infer<typeof requestResultSchema>;
export type LoadResult = z.infer<typeof loadResultSchema>;
export type DocsResult = z.infer<typeof docsResultSchema>;

export interface WorkbenchApi {
    sendRequest(request: HttpRequest): Promise<RequestResult>;
    runLoad(request: LoadRequest): Promise<LoadResult>;
    saveDocs(documentation: Documentation): Promise<DocsResult>;
    getMockUrl(): Promise<string>;
}
