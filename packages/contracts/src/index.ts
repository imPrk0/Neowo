import { z } from 'zod';
import type { WindowControlsApi } from './window-controls.js';
import type { WorkbenchApi } from './workbench.js';

export * from './window-controls.js';
export * from './workbench.js';

export const EXAMPLE_CHANNEL = 'neowo:run-example';
export const exampleRequestSchema = z.strictObject({ kind: z.enum(['success', 'failure']) });
export const exampleResultSchema = z.union([
    z.strictObject({ ok: z.literal(true), status: z.number().int().min(200).max(299), body: z.string() }),
    z.strictObject({ ok: z.literal(false), code: z.literal('http'), status: z.number().int().min(300).max(599) }),
    z.strictObject({ ok: z.literal(false), code: z.enum(['unauthorized', 'invalid', 'unavailable']) })
]);

export type ExampleRequest = z.infer<typeof exampleRequestSchema>;
export type ExampleResult = z.infer<typeof exampleResultSchema>;

export interface DesktopApi extends WorkbenchApi {
    windowControls?: WindowControlsApi;
    runExample(request: ExampleRequest): Promise<ExampleResult>;
}
