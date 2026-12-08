import { requestDraftSchema } from '@neowo/contracts';
import type { RequestDraft } from '@neowo/contracts';

interface ImportResult {
    name: string;
    requests: RequestDraft[];
    skipped: number;
}

function record(value: unknown): Record<string, unknown> | undefined {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
        ? Object.fromEntries(Object.entries(value))
        : undefined;
}

function string(value: unknown): string {
    return typeof value === 'string' ? value : '';
}

function entries(value: unknown): unknown[] {
    return Array.isArray(value) ? value : [];
}

function parseJsonCollection(source: string): ImportResult {
    const root = record(JSON.parse(source));
    const info = record(root?.info);
    if (!root || !Array.isArray(root.item) || !/\/v2\.[01]\.0\//.test(string(info?.schema))) {
        throw new Error('Unsupported JSON collection.');
    }
    const result: ImportResult = { name: string(info?.name).trim().slice(0, 120), requests: [], skipped: 0 };
    const work = entries(root.item)
        .map((value) => ({ value, auth: record(root.auth) }))
        .reverse();
    while (work.length && result.requests.length < 100) {
        const entry = work.pop();
        const node = record(entry?.value);
        if (Array.isArray(node?.item)) {
            for (const child of [...entries(node.item)].reverse())
                work.push({ value: child, auth: record(node.auth) ?? entry?.auth });
            continue;
        }
        const request = record(node?.request);
        const url = string(record(request?.url)?.raw) || string(request?.url);
        const body = record(request?.body);
        const auth = record(request?.auth) ?? entry?.auth;
        const unsupportedAuth = auth && auth.type !== 'noauth';
        const headers = entries(request?.header).flatMap((value) => {
            const item = record(value);
            return item?.disabled ? [] : [[string(item?.key), string(item?.value)]];
        });
        const parsed = requestDraftSchema.safeParse({
            name: string(node?.name),
            method: request?.method,
            url,
            headers,
            body: string(body?.raw),
            description: string(record(request?.description)?.content) || string(request?.description)
        });
        if (!url || !parsed.success || (body && body.mode !== 'raw') || unsupportedAuth) {
            result.skipped += 1;
            continue;
        }
        result.requests.push(parsed.data);
    }
    result.skipped += work.length;
    return result;
}

function bruBlocks(source: string) {
    const blocks = new Map<string, string>();
    const lines = source.replaceAll('\r\n', '\n').split('\n');
    let kind: string | undefined;
    let content: string[] = [];
    for (const line of lines) {
        if (kind === undefined) {
            const start = /^([a-z][\w:-]*)\s*\{\s*$/.exec(line);
            if (start?.[1]) {
                kind = start[1];
                content = [];
            }
        } else if (/^}\s*$/.test(line)) {
            blocks.set(kind, content.join('\n').trim());
            kind = undefined;
        } else {
            content.push(line);
        }
    }
    if (kind) throw new Error('Incomplete .bru block.');
    return blocks;
}

function bruFields(block = '') {
    return block.split('\n').flatMap((line) => {
        const separator = line.indexOf(':');
        const key = line.slice(0, separator).trim();
        if (separator < 1 || key.startsWith('~')) return [];
        return [[key, line.slice(separator + 1).trim()]] as [string, string][];
    });
}

function parseBruRequest(source: string, filename: string): ImportResult {
    const blocks = bruBlocks(source);
    const name = new Map(bruFields(blocks.get('meta'))).get('name') || filename.replace(/\.bru$/i, '').slice(0, 120);
    const method = [...blocks.keys()].find((key) => /^(get|post|put|patch|delete|head|options)$/.test(key));
    if (!method) throw new Error('Unsupported .bru request.');
    const request = new Map(bruFields(blocks.get(method)));
    const bodyType = request.get('body') ?? 'none';
    const auth = request.get('auth') ?? 'none';
    if (!request.get('url') || !['none', 'json', 'text'].includes(bodyType) || !['none', 'inherit'].includes(auth)) {
        throw new Error('Unsupported .bru request options.');
    }
    const query = bruFields(blocks.get('params:query') ?? blocks.get('query'));
    const url = request.get('url') ?? '';
    const base = url.split('#', 1)[0] ?? '';
    const missingQuery = query.filter(([key]) => !new URLSearchParams(base.split('?')[1]).has(key));
    const headers = bruFields(blocks.get('headers'));
    if (bodyType === 'json' && !headers.some(([key]) => key.toLowerCase() === 'content-type')) {
        headers.push(['Content-Type', 'application/json']);
    }
    const parsed = requestDraftSchema.parse({
        name,
        method: method.toUpperCase(),
        url: missingQuery.length ? `${base}${base.includes('?') ? '&' : '?'}${new URLSearchParams(missingQuery)}` : url,
        headers,
        body: bodyType === 'none' ? '' : (blocks.get(`body:${bodyType}`) ?? ''),
        description: blocks.get('docs') ?? ''
    });
    return { name, requests: [parsed], skipped: 0 };
}

export function importRequests(source: string, filename: string): ImportResult {
    return /\.bru$/i.test(filename) ? parseBruRequest(source, filename) : parseJsonCollection(source);
}
