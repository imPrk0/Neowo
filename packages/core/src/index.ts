export type ExampleKind = 'success' | 'failure';
export type ExampleResponse = { status: number; body: string };

export interface ExampleTransport {
    requestExample(kind: ExampleKind): Promise<ExampleResponse>;
}

export function runExample(transport: ExampleTransport, kind: ExampleKind): Promise<ExampleResponse> {
    return transport.requestExample(kind);
}

export * from './http.js';
