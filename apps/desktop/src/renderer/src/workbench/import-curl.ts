import { httpRequestSchema } from '@neowo/contracts';
import type { RequestDraft } from '@neowo/contracts';

function readArguments(command: string) {
    const args: string[] = [];
    let value = '';
    let started = false;
    let quote: '"' | "'" | undefined;

    for (let index = 0; index < command.length; index += 1) {
        const char = command[index];
        const next = command[index + 1];
        if (char === undefined) break;
        if (char === '\\' && quote !== "'") {
            if (next === '\n' || (next === '\r' && command[index + 2] === '\n')) {
                index += next === '\r' ? 2 : 1;
                continue;
            }
            if (next === undefined) throw new Error('Incomplete escape.');
            if (!quote || ['"', '\\', '$', '`'].includes(next)) {
                value += next;
                started = true;
                index += 1;
                continue;
            }
        }
        if (char === quote) {
            quote = undefined;
        } else if (!quote && (char === '"' || char === "'")) {
            quote = char;
            started = true;
        } else if (!quote && /\s/.test(char)) {
            if (started) args.push(value);
            value = '';
            started = false;
        } else {
            if (
                (!quote && /[;&|<>()]/.test(char)) ||
                (quote !== "'" && (char === '`' || (char === '$' && /[({A-Za-z_0-9]/.test(next ?? ''))))
            ) {
                throw new Error('Shell syntax is unsupported.');
            }
            value += char;
            started = true;
        }
    }

    if (quote) throw new Error('Unclosed quote.');
    if (started) args.push(value);
    return args;
}

export function importCurl(command: string): RequestDraft {
    if (command.length > 600_000) throw new Error('cURL input is too large.');
    const args = readArguments(command.trim());
    if (!['curl', 'curl.exe'].includes(args.shift() ?? '')) throw new Error('Expected a cURL command.');

    let method: string | undefined;
    let url: string | undefined;
    let body: string | undefined;
    let bodyType: string | undefined;
    const headers: [string, string][] = [];

    for (let index = 0; index < args.length; index += 1) {
        const arg = args[index];
        if (arg === undefined) break;
        if (/^https?:\/\//i.test(arg) && url === undefined) {
            url = arg;
            continue;
        }
        if (arg === '--head' || arg === '-I') {
            if (method && method !== 'HEAD') throw new Error('Conflicting HTTP methods.');
            method = 'HEAD';
            continue;
        }
        if (['--compressed', '-s', '--silent', '-S', '--show-error'].includes(arg)) continue;
        const match = /^(--[\w-]+)=(.*)$/s.exec(arg) ?? /^(-[XHd])(.+)$/s.exec(arg);
        const option = match?.[1] ?? arg;
        if (
            ![
                '-X',
                '--request',
                '-H',
                '--header',
                '--url',
                '-d',
                '--data',
                '--data-raw',
                '--data-binary',
                '--json'
            ].includes(option)
        ) {
            throw new Error('Unsupported cURL option.');
        }
        const value = match?.[2] ?? args[++index];
        if (value === undefined) throw new Error('Missing cURL option value.');
        if (option === '-X' || option === '--request') {
            if (method && method !== value.toUpperCase()) throw new Error('Conflicting HTTP methods.');
            method = value.toUpperCase();
        } else if (option === '-H' || option === '--header') {
            const colon = value.indexOf(':');
            if (colon < 1 || value.startsWith('@')) throw new Error('Expected a header name and value.');
            headers.push([value.slice(0, colon).trim(), value.slice(colon + 1).trim()]);
        } else if (option === '--url') {
            if (url !== undefined) throw new Error('Only one URL is supported.');
            url = value;
        } else {
            if (body !== undefined || (option !== '--data-raw' && value.startsWith('@'))) {
                throw new Error('Expected a single inline request body.');
            }
            body = value;
            bodyType = option === '--json' ? 'application/json' : 'application/x-www-form-urlencoded';
        }
    }

    const hasHeader = (name: string) => headers.some(([key]) => key.toLowerCase() === name);
    if (bodyType && !hasHeader('content-type')) headers.push(['Content-Type', bodyType]);
    if (bodyType === 'application/json' && !hasHeader('accept')) headers.push(['Accept', 'application/json']);
    const request = httpRequestSchema.parse({
        method: method ?? (body === undefined ? 'GET' : 'POST'),
        url,
        headers,
        body: body ?? ''
    });
    const target = new URL(request.url);
    return {
        ...request,
        name: (target.pathname === '/' ? target.hostname : target.pathname).slice(0, 120),
        description: ''
    };
}
