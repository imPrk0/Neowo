import { once } from 'node:events';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { readPorts } from './environment.mjs';

export async function startMock(port = 0) {
    const server = createServer((request, response) => {
        const success = request.method === 'GET' && request.url === '/example';
        const failure = request.method === 'GET' && request.url === '/example/failure';
        const status = success ? 200 : failure ? 503 : 404;
        const body = success ? { message: 'Hello from Neowo' } : { error: failure ? 'unavailable' : 'not found' };
        response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
        response.end(JSON.stringify(body));
    });
    const listening = once(server, 'listening');
    server.listen(port, '127.0.0.1');
    await listening;

    const address = server.address();
    if (!address || typeof address === 'string') {
        throw new Error('Could not determine the mock server port.');
    }
    return {
        port: address.port,
        async close() {
            const closed = once(server, 'close');
            server.close();
            server.closeAllConnections();
            await closed;
        }
    };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const mock = await startMock(readPorts(process.env).mock);
    console.log(`Neowo mock server listening on http://127.0.0.1:${mock.port}/example`);
}
