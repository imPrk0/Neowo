import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { readPorts } from './environment.mjs';
import { turbo } from './process.mjs';

const [selected] = process.argv.slice(2);
if (selected !== undefined && !['desktop', 'docs'].includes(selected)) {
    throw new Error('Expected desktop or docs.');
}
if (existsSync('.env')) {
    loadEnvFile();
}
readPorts(process.env);

const desktop = '--filter=@neowo/desktop...';
const docs = '--filter=@neowo/docs';
if (selected !== 'docs') {
    await turbo(['build', '--filter=@neowo/desktop^...']).finished;
}

const filters = selected === 'docs' ? [docs] : selected === 'desktop' ? [desktop] : [desktop, docs];
const job = turbo(['dev', ...filters]);
let stopping = false;
const stop = () => {
    stopping = true;
    job.child.kill();
};
process.once('SIGINT', stop);
process.once('SIGTERM', stop);
try {
    await job.finished;
} catch (error) {
    if (!stopping) {
        throw error;
    }
}
