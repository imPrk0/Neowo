import { readdir, rm } from 'node:fs/promises';

const directories = ['.turbo', 'coverage', 'playwright-report', 'test-results', 'native/target'];
for (const scope of ['apps', 'packages']) {
    for (const item of await readdir(scope, { withFileTypes: true })) {
        if (item.isDirectory()) {
            for (const output of [
                '.turbo',
                'dist',
                'out',
                'release',
                '.vitepress/cache',
                '.vitepress/dist',
                'node_modules/.vite'
            ]) {
                directories.push(`${scope}/${item.name}/${output}`);
            }
        }
    }
}
await Promise.all(directories.map((directory) => rm(directory, { recursive: true, force: true })));
