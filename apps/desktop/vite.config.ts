import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import UnoCSS from 'unocss/vite';
import { defineConfig } from 'vite';
import { electronSimple } from 'vite-plugin-electron/multi-env';
import { readPorts } from '../../scripts/environment.mjs';

const directory = import.meta.dirname;

export default defineConfig(({ command, mode }) => {
    const port = readPorts(process.env).desktop;
    const emptyOutDir = command === 'build';

    return {
        root: resolve(directory, 'src/renderer'),
        base: './',
        build: { outDir: resolve(directory, 'out/renderer'), emptyOutDir },
        server: { host: '127.0.0.1', port, strictPort: true },
        plugins: [
            vue(),
            UnoCSS(resolve(directory, 'uno.config.ts')),
            electronSimple({
                main: {
                    input: resolve(directory, 'src/main/index.ts'),
                    bundleDeps: true,
                    async onstart({ startup }) {
                        const args = mode === 'debug' ? ['.', '--inspect=9229', '--remote-debugging-port=9222'] : ['.'];
                        await startup(args, {
                            cwd: directory,
                            env: { ...process.env, VITE_DEV_SERVER_URL: `http://127.0.0.1:${port}/` }
                        });
                    },
                    options: {
                        build: {
                            outDir: resolve(directory, 'out/main'),
                            emptyOutDir,
                            sourcemap: !emptyOutDir,
                            lib: {
                                entry: resolve(directory, 'src/main/index.ts'),
                                formats: ['es'],
                                fileName: () => 'index.js'
                            }
                        }
                    }
                },
                preload: {
                    input: resolve(directory, 'src/preload/index.ts'),
                    bundleDeps: true,
                    options: {
                        build: {
                            outDir: resolve(directory, 'out/preload'),
                            emptyOutDir,
                            sourcemap: !emptyOutDir,
                            rolldownOptions: { output: { entryFileNames: 'index.cjs' } }
                        }
                    }
                }
            }),
            {
                name: 'development-content-policy',
                transformIndexHtml(html) {
                    if (command === 'serve') {
                        return html
                            .replace("style-src 'self'", "style-src 'self' 'unsafe-inline'")
                            .replace("connect-src 'none'", `connect-src ws://127.0.0.1:${port}`);
                    }
                }
            }
        ]
    };
});
