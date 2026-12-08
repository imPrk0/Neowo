import { expect, it } from 'vitest';
import { importCurl } from './import-curl';

it('imports a multiline cURL request with a JSON body and quoted header', () => {
    const command = [
        "curl 'http://127.0.0.1:8787/example?filter=ready&page=1'",
        `  -H 'X-Sample: entry with spaces'`,
        `  --json='{"message":"hello"}'`
    ].join(' \\\n');
    expect(importCurl(command)).toEqual({
        name: '/example',
        method: 'POST',
        url: 'http://127.0.0.1:8787/example?filter=ready&page=1',
        headers: [
            ['X-Sample', 'entry with spaces'],
            ['Content-Type', 'application/json'],
            ['Accept', 'application/json']
        ],
        body: '{"message":"hello"}',
        description: ''
    });
    expect(importCurl(`curl -XGET -H'Accept: application/json' http://127.0.0.1:8787/example`).method).toBe('GET');
});

it('treats shell metacharacters in single quotes as request data', () => {
    expect(importCurl("curl http://127.0.0.1:8787/example --data-raw 'a=$(value); b=1'").body).toBe('a=$(value); b=1');
    expect(importCurl("curl http://127.0.0.1:8787/example --data-raw '@literal'").body).toBe('@literal');
});

it.each([
    'curl http://127.0.0.1:8787/example; another-command',
    'curl "http://127.0.0.1:8787/$(another-command)"',
    'curl http://127.0.0.1:8787/example --data @local-file',
    'curl --config local-file',
    'curl file:///local-file',
    'curl http://127.0.0.1:8787/example http://127.0.0.1:8787/another',
    'curl http://127.0.0.1:8787/example "'
])('rejects unsupported input without running commands: %s', (command) => {
    expect(() => importCurl(command)).toThrow();
});
