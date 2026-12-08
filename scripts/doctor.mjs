import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { readPorts } from './environment.mjs';

const { engines, packageManager } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const check = (label, actual, expected) => {
    if (actual !== expected) {
        console.error(`${label}: found ${actual || 'no executable'}, expected ${expected}.`);
        process.exitCode = 1;
    } else {
        console.log(`${label} ${actual}`);
    }
};
const pnpm = spawnSync('pnpm', ['--version'], {
    encoding: 'utf8',
    shell: process.platform === 'win32'
});
check('Node.js', process.versions.node, engines.node);
check('pnpm', pnpm.stdout?.trim(), packageManager.split('@')[1]);

const cargo = spawnSync('cargo', ['+stable', '--version'], { encoding: 'utf8' });
console.log(cargo.status === 0 ? cargo.stdout.trim() : 'Rust Stable is optional for JavaScript development.');

if (existsSync('.env')) {
    loadEnvFile();
}
const ports = readPorts(process.env);
console.log(`Loopback ports: desktop ${ports.desktop}, docs ${ports.docs}, mock ${ports.mock}`);
