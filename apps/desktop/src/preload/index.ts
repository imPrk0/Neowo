import { contextBridge, ipcRenderer } from 'electron';
import {
    EXAMPLE_CHANNEL,
    WINDOW_CONTROL_CHANNELS,
    WORKBENCH_CHANNELS,
    docsResultSchema,
    exampleResultSchema,
    loadResultSchema,
    mockUrlSchema,
    requestResultSchema
} from '@neowo/contracts';
import type { DesktopApi } from '@neowo/contracts';

const api: DesktopApi = {
    async runExample(request) {
        const result: unknown = await ipcRenderer.invoke(EXAMPLE_CHANNEL, request);
        return exampleResultSchema.parse(result);
    },
    async sendRequest(request) {
        return requestResultSchema.parse(await ipcRenderer.invoke(WORKBENCH_CHANNELS.request, request));
    },
    async runLoad(request) {
        return loadResultSchema.parse(await ipcRenderer.invoke(WORKBENCH_CHANNELS.load, request));
    },
    async saveDocs(documentation) {
        return docsResultSchema.parse(await ipcRenderer.invoke(WORKBENCH_CHANNELS.docs, documentation));
    },
    async getMockUrl() {
        return mockUrlSchema.parse(await ipcRenderer.invoke(WORKBENCH_CHANNELS.mock));
    }
};

if (process.platform !== 'darwin' && process.platform !== 'win32') {
    api.windowControls = {
        async perform(action) {
            await ipcRenderer.invoke(WINDOW_CONTROL_CHANNELS.action, action);
        },
        async isMaximized() {
            return (await ipcRenderer.invoke(WINDOW_CONTROL_CHANNELS.maximized)) === true;
        },
        onMaximizedChanged(listener) {
            const receive = (_event: unknown, maximized: unknown) => {
                if (typeof maximized === 'boolean') listener(maximized);
            };
            ipcRenderer.on(WINDOW_CONTROL_CHANNELS.maximizedChanged, receive);
            return () => {
                ipcRenderer.removeListener(WINDOW_CONTROL_CHANNELS.maximizedChanged, receive);
            };
        }
    };
}

contextBridge.exposeInMainWorld('neowo', api);
