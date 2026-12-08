import { spawn } from 'node:child_process';

export function run(command, args, options = {}) {
    const child = spawn(command, args, { stdio: 'inherit', ...options });
    const finished = new Promise((resolve, reject) => {
        child.once('error', reject);
        child.once('exit', (code, signal) => {
            if (code === 0) {
                resolve();
            } else {
                reject(new Error(`${command} exited with ${signal ?? code}.`));
            }
        });
    });
    return { child, finished };
}

export function pnpm(args, options = {}) {
    if (process.platform === 'win32') {
        // Arguments are selected by repository scripts. Quote shell metacharacters in Turbo filters.
        const command = ['pnpm', ...args.map((arg) => '"' + arg + '"')].join(' ');
        return run(command, [], { shell: true, ...options });
    }
    return run('pnpm', args, options);
}

export function turbo(args) {
    const env = {
        ...process.env,
        DO_NOT_TRACK: '1',
        ELECTRON_NO_TELEMETRY: '1',
        TURBO_TELEMETRY_DISABLED: '1',
        TURBO_NO_UPDATE_NOTIFIER: '1'
    };
    return pnpm(['exec', 'turbo', 'run', ...args, '--cache=local:rw'], { env });
}
