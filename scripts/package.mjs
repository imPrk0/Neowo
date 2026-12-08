import { pnpm, turbo } from './process.mjs';

const target = { darwin: '--mac', win32: '--win', linux: '--linux' }[process.platform];
if (!target) {
    throw new Error(`Desktop packaging is unavailable on ${process.platform}.`);
}
if (process.platform === 'linux' && !process.env.NEOWO_LINUX_MAINTAINER?.trim()) {
    throw new Error('Set NEOWO_LINUX_MAINTAINER for the DEB and RPM package metadata.');
}
const arch = process.argv[2] ?? process.arch;
if (!['arm64', 'x64'].includes(arch) || (process.platform === 'darwin' && arch !== 'arm64')) {
    throw new Error(`Desktop packaging is unavailable for ${process.platform}/${arch}.`);
}
await turbo(['build', '--filter=@neowo/desktop']).finished;
await pnpm(['--filter=@neowo/desktop', 'package', target, `--${arch}`], {
    env: {
        ...process.env,
        DO_NOT_TRACK: '1',
        CSC_IDENTITY_AUTO_DISCOVERY: process.env.CSC_IDENTITY_AUTO_DISCOVERY ?? 'false',
        NO_UPDATE_NOTIFIER: '1'
    }
}).finished;
