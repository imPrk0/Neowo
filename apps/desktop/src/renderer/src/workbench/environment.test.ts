import { expect, it, vi } from 'vitest';
import { getDocumentationPath, parseEnvironment, resolveRequestUrl, substituteVariables } from './environment';

it('switches endpoints and encodes environment variables within URL components', () => {
    const local = parseEnvironment('Local', 'http://127.0.0.1:9000/', 'customer=a/b\nfilter=active&limit=3');
    const staging = parseEnvironment('Staging', 'https://example.org/api/', 'customer=staging\nfilter=ready');
    expect(local).toBeDefined();
    expect(staging).toBeDefined();
    if (!local || !staging) return;
    const template = '{{baseUrl}}/customers/{{customer}}?filter=%7B%7Bfilter%7D%7D';
    expect(resolveRequestUrl(template, local)).toBe('http://127.0.0.1:9000/customers/a%2Fb?filter=active%26limit%3D3');
    expect(resolveRequestUrl(template, staging)).toBe('https://example.org/api/customers/staging?filter=ready');
    expect(resolveRequestUrl('https://{{customer}}/path', local)).toBeUndefined();
    expect(resolveRequestUrl('{{baseUrl}}/{{missing}}', local)).toBeUndefined();
    expect(substituteVariables('key={{customer}}', local.variables)).toBe('key=a/b');
    expect(substituteVariables('{{missing}}', local.variables)).toBeUndefined();
});

it('rejects base URL credentials, query data and duplicate variables', () => {
    expect(parseEnvironment('QA', 'https://user:secret@example.org/api', '')).toBeUndefined();
    expect(parseEnvironment('QA', 'https://example.org/?', '')).toBeUndefined();
    expect(parseEnvironment('QA', 'https://example.org', 'token=first\ntoken=second')).toBeUndefined();
    expect(parseEnvironment('QA', '', 'token=first=second')?.variables.get('token')).toBe('first=second');
});

it('resolves variables with spaces in base URLs, paths, query table values, and request text', () => {
    const environment = parseEnvironment('Local', 'https://example.org/api', 'customer=a/b\nfilter=a&b');
    if (!environment) throw new Error('Expected valid environment.');
    const query = new URLSearchParams({ filter: '{{ filter }}' });
    expect(resolveRequestUrl(`{{ baseUrl }}/customers/{{ customer }}?${query}`, environment)).toBe(
        'https://example.org/api/customers/a%2Fb?filter=a%26b'
    );
    expect(resolveRequestUrl('{{ baseUrl }}?filter=%7B%7B%20filter%20%7D%7D', environment)).toBe(
        'https://example.org/api?filter=a%26b'
    );
    expect(resolveRequestUrl('{{ baseUrl }}/{{ missing }}', environment)).toBeUndefined();
    expect(substituteVariables('key={{ customer }}', environment.variables)).toBe('key=a/b');
    expect(substituteVariables('{{ customer name }}', environment.variables)).toBeUndefined();
});

it('uses documented parameter placeholders without resolving the active environment', () => {
    expect(getDocumentationPath('{{baseUrl}}/customers/{{customer}}?token=private')).toBe('/customers/{customer}');
    expect(getDocumentationPath('{{ baseUrl }}/customers/{{ customer }}?token=private')).toBe('/customers/{customer}');
    expect(getDocumentationPath('https://example.org/customers/%7B%7Bcustomer%7D%7D')).toBe('/customers/{customer}');
    expect(getDocumentationPath('file:///tmp/example')).toBeUndefined();
});

it('uses inclusive bounds and defaults for omitted random integer bounds', () => {
    const random = vi.spyOn(Math, 'random');
    const variables = new Map<string, string>();
    try {
        random.mockReturnValue(0);
        expect(substituteVariables('{{$randomInt(1,600)}}/{{$randomInt(,600)}}', variables)).toBe('1/0');
        random.mockReturnValue(1 - Number.EPSILON);
        expect(substituteVariables('{{$randomInt(1,600)}}/{{$randomInt(1,)}}', variables)).toBe('600/1000');
        expect(substituteVariables('{{$randomInt}}/{{$randomInt(,)}}', variables)).toBe('1000/1000');
        expect(substituteVariables('{ "id": {{ $randomInt( -3, -3 ) }} }', variables)).toBe('{ "id": -3 }');
    } finally {
        random.mockRestore();
    }
});

it('rejects invalid random integer bounds and resolves URL-encoded arguments', () => {
    const variables = new Map<string, string>();
    for (const expression of ['(600,1)', '(1.5,600)', '(NaN,600)', '(1,2,3)', '(1,9007199254740992)']) {
        expect(substituteVariables(`{{$randomInt${expression}}}`, variables)).toBeUndefined();
    }
    const environment = { name: 'Local', baseUrl: 'https://example.org', variables };
    const query = new URLSearchParams({ number: '{{ $randomInt( 600, 600 ) }}' });
    expect(resolveRequestUrl(`{{baseUrl}}/items/{{$randomInt(1,1)}}?${query}`, environment)).toBe(
        'https://example.org/items/1?number=600'
    );
    const nested = new URLSearchParams({ number: '{{literal {{$randomInt(600,600)}}' });
    expect(resolveRequestUrl(`{{baseUrl}}/items?${nested}`, environment)).toBe(
        'https://example.org/items?number=%7B%7Bliteral+600'
    );
    expect(getDocumentationPath('{{baseUrl}}/items/{{ $randomInt(1, 600) }}')).toBe('/items/{randomInt}');
});
