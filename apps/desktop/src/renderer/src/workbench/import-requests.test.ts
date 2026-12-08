import { expect, it } from 'vitest';
import { importRequests } from './import-requests';

it('imports nested HTTP requests from a JSON collection and skips unsupported payloads', () => {
    const imported = importRequests(
        JSON.stringify({
            info: {
                name: 'Example API',
                schema: 'https://example.invalid/json/collection/v2.1.0/collection.json'
            },
            item: [
                {
                    name: 'Folder',
                    item: [
                        {
                            name: 'Example',
                            request: {
                                method: 'GET',
                                url: { raw: '{{baseUrl}}/example' },
                                header: [
                                    { key: 'Accept', value: 'application/json' },
                                    { key: 'X-Disabled', value: 'no', disabled: true }
                                ]
                            }
                        },
                        {
                            name: 'Unsupported',
                            request: { method: 'POST', url: 'http://127.0.0.1:8787', body: { mode: 'formdata' } }
                        }
                    ]
                }
            ]
        }),
        'collection.json'
    );
    expect(imported).toEqual({
        name: 'Example API',
        requests: [
            {
                name: 'Example',
                method: 'GET',
                url: '{{baseUrl}}/example',
                headers: [['Accept', 'application/json']],
                body: '',
                description: ''
            }
        ],
        skipped: 1
    });
});

it('imports a .bru request with a JSON body while ignoring script blocks', () => {
    const imported = importRequests(
        `meta {
  name: Create example
  type: http
}
post {
  url: {{baseUrl}}/example?existing=1
  body: json
  auth: none
}
params:query {
  name: New value
  ~ignored: value
}
body:json {
  {
    "hello": {"world": true}
  }
}
script:pre-request {
  throw new Error('must not execute');
}
`,
        'example.bru'
    );
    expect(imported.requests[0]).toMatchObject({
        method: 'POST',
        url: '{{baseUrl}}/example?existing=1&name=New+value',
        headers: [['Content-Type', 'application/json']]
    });
    expect(JSON.parse(imported.requests[0]?.body ?? '')).toEqual({ hello: { world: true } });
});
