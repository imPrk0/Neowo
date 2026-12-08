/** @param {Record<string, string | undefined>} env */
export function readPorts(env) {
    const desktop = readPort(env.NEOWO_DESKTOP_PORT, 5173, 'NEOWO_DESKTOP_PORT');
    const docs = readPort(env.NEOWO_DOCS_PORT, 5174, 'NEOWO_DOCS_PORT');
    const mock = readPort(env.NEOWO_MOCK_PORT, 8787, 'NEOWO_MOCK_PORT');

    if (new Set([desktop, docs, mock]).size !== 3) {
        throw new Error('Neowo development ports must be distinct.');
    }
    return { desktop, docs, mock };
}

/**
 * @param {string | undefined} value
 * @param {number} fallback
 * @param {string} name
 */
function readPort(value, fallback, name) {
    if (value === undefined) {
        return fallback;
    }
    const port = Number(value);
    if (!/^[0-9]+$/.test(value) || !Number.isInteger(port) || port < 1024 || port > 65535) {
        throw new Error(`${name} must be an integer between 1024 and 65535.`);
    }
    return port;
}
