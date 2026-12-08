export interface HttpRequest {
    method: string;
    url: string;
    headers: [string, string][];
    body: string;
}

export interface HttpResponse {
    status: number;
    body: string;
    headers: [string, string][];
    durationMs: number;
    bytes: number;
    truncated: boolean;
}

export interface HttpTransport {
    send(request: HttpRequest): Promise<HttpResponse>;
}

export async function runLoad(
    transport: HttpTransport,
    request: HttpRequest,
    count: number,
    concurrency: number,
    now: () => number
) {
    const start = now();
    let next = 0;
    let failed = 0;
    const durations: number[] = [];

    async function runWorker() {
        while (next < count) {
            next += 1;
            const requestStart = now();
            try {
                const response = await transport.send(request);
                if (response.status >= 400) failed += 1;
            } catch {
                failed += 1;
            }
            durations.push(now() - requestStart);
        }
    }

    await Promise.all(Array.from({ length: Math.min(count, concurrency) }, runWorker));
    durations.sort((left, right) => left - right);
    const durationMs = now() - start;
    return {
        count,
        failed,
        durationMs,
        p95Ms: durations[Math.ceil(count * 0.95) - 1] ?? 0,
        requestsPerSecond: (count * 1000) / Math.max(1, durationMs)
    };
}

export function checkResponse(
    response: Pick<HttpResponse, 'status' | 'body' | 'truncated'>,
    status: number,
    contains: string
) {
    return {
        status: response.status === status,
        body: !contains ? undefined : response.body.includes(contains) ? true : response.truncated ? undefined : false
    };
}
