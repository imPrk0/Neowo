import electron from 'electron/package.json' with { type: 'json' };

const linuxMaintainer = process.env.NEOWO_LINUX_MAINTAINER;
const homepage = process.env.NEOWO_RELEASE_HOMEPAGE;

export default {
    appId: 'app.neowo.desktop',
    productName: 'Neowo',
    icon: 'src/renderer/public/neowo-icon.png',
    electronVersion: electron.version,
    directories: { output: 'release' },
    files: ['out/**/*', 'package.json'],
    ...(homepage ? { extraMetadata: { homepage } } : {}),
    mac: {
        target: ['dmg', 'zip'],
        category: 'public.app-category.developer-tools'
    },
    win: { target: ['nsis', 'portable'] },
    nsis: { perMachine: false },
    linux: {
        target: ['AppImage', 'deb', 'rpm', 'tar.gz'],
        category: 'Development',
        ...(linuxMaintainer ? { maintainer: linuxMaintainer } : {})
    }
};
