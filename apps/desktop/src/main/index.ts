import { mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { app, BrowserWindow, dialog, ipcMain, nativeTheme, session } from 'electron';
import type { BrowserWindowConstructorOptions, IpcMainInvokeEvent } from 'electron';
import { EXAMPLE_CHANNEL, WINDOW_CONTROL_CHANNELS, WORKBENCH_CHANNELS, windowActionSchema } from '@neowo/contracts';
import { createHttpTransport, createMockTransport } from '@neowo/network';
import { readPorts } from '../../../../scripts/environment.mjs';
import { handleExample } from './example-handler';
import { createWorkbenchHandlers } from './workbench-handlers';

const ports = readPorts(process.env);
const rendererPath = join(import.meta.dirname, '../renderer/index.html');
const devOrigin = `http://127.0.0.1:${ports.desktop}`;
const devUrl = devOrigin + '/';
const inDevelopment = !app.isPackaged && [devOrigin, devUrl].includes(process.env.VITE_DEV_SERVER_URL ?? '');
const allowedUrl = inDevelopment ? devUrl : pathToFileURL(rendererPath).href;
const windowIcon = inDevelopment
    ? join(app.getAppPath(), 'src/renderer/public/neowo-icon.png')
    : join(import.meta.dirname, '../renderer/neowo-icon.png');
const transport = createMockTransport(ports.mock);
const mac = process.platform === 'darwin';
const windows = process.platform === 'win32';
// Match the workbench's topbar height so native caption buttons are centered in it.
const TOPBAR_HEIGHT = 50;

function windowsOverlay() {
    return {
        height: TOPBAR_HEIGHT,
        color: '#00000000',
        symbolColor: nativeTheme.shouldUseDarkColors ? '#eeeef9' : '#1e2333'
    };
}

function windowFrame(): BrowserWindowConstructorOptions {
    if (mac) return { titleBarStyle: 'hidden', titleBarOverlay: { height: TOPBAR_HEIGHT } };
    if (windows) return { titleBarStyle: 'hidden', titleBarOverlay: windowsOverlay(), autoHideMenuBar: true };
    // Linux desktop settings can move or omit native buttons.
    return { frame: false, autoHideMenuBar: true };
}

if (!app.isPackaged) {
    const profile = app.commandLine.getSwitchValue('user-data-dir');
    app.setPath('userData', isAbsolute(profile) ? profile : join(app.getPath('appData'), 'Neowo Development'));
}

let window: BrowserWindow | undefined;
const workbench = createWorkbenchHandlers(createHttpTransport(), createHttpTransport(2000, 16_384), async (html) => {
    if (!window) return false;
    const { canceled, filePath } = await dialog.showSaveDialog(window, {
        defaultPath: 'api-reference.html'
    });
    if (canceled || !filePath) return false;
    const temporary = await mkdtemp(join(dirname(filePath), '.neowo-'));
    try {
        const file = join(temporary, 'documentation.html');
        await writeFile(file, html, { encoding: 'utf8', mode: 0o600 });
        await rename(file, filePath);
        return true;
    } finally {
        await rm(temporary, { recursive: true, force: true });
    }
});

function isTrusted(event: IpcMainInvokeEvent) {
    const frame = event.senderFrame;
    const sender = window?.webContents;
    return !!sender && event.sender === sender && frame === sender.mainFrame && frame.url === allowedUrl;
}

function registerWindowControls() {
    ipcMain.handle(WINDOW_CONTROL_CHANNELS.maximized, (event) => isTrusted(event) && window?.isMaximized() === true);
    ipcMain.handle(WINDOW_CONTROL_CHANNELS.action, (event, payload: unknown) => {
        if (!window || !isTrusted(event)) return;
        const action = windowActionSchema.safeParse(payload);
        if (!action.success) return;
        switch (action.data) {
            case 'minimize':
                window.minimize();
                break;
            case 'toggle-maximize':
                if (window.isMaximized()) window.unmaximize();
                else window.maximize();
                break;
            case 'close':
                window.close();
                break;
        }
    });
}

async function openWindow() {
    const next = new BrowserWindow({
        width: 1320,
        height: 860,
        minWidth: 740,
        minHeight: 580,
        backgroundColor: '#f8f9fc',
        ...windowFrame(),
        ...(!mac ? { icon: windowIcon } : {}),
        webPreferences: {
            preload: join(import.meta.dirname, '../preload/index.cjs'),
            sandbox: true,
            contextIsolation: true,
            nodeIntegration: false,
            webviewTag: false
        }
    });
    window = next;
    if (!mac && !windows) {
        const sendMaximizedState = () => {
            if (next.webContents.getURL() === allowedUrl) {
                next.webContents.send(WINDOW_CONTROL_CHANNELS.maximizedChanged, next.isMaximized());
            }
        };
        next.on('maximize', sendMaximizedState);
        next.on('unmaximize', sendMaximizedState);
    }
    next.on('closed', () => {
        if (window === next) {
            window = undefined;
        }
    });
    next.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
    next.webContents.on('will-navigate', (event) => event.preventDefault());
    next.webContents.on('will-frame-navigate', (event) => event.preventDefault());
    next.webContents.on('will-redirect', (event) => event.preventDefault());
    next.webContents.on('will-attach-webview', (event) => event.preventDefault());

    await (inDevelopment ? next.loadURL(allowedUrl) : next.loadFile(rendererPath));
}

function fail(error: unknown) {
    console.error('Neowo could not start.', error);
    app.exit(1);
}

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

void app
    .whenReady()
    .then(async () => {
        if (!app.isPackaged) app.dock?.setIcon(windowIcon);
        session.defaultSession.setPermissionCheckHandler(() => false);
        session.defaultSession.setPermissionRequestHandler((_contents, _permission, respond) => respond(false));
        ipcMain.handle(EXAMPLE_CHANNEL, (event, payload: unknown) =>
            handleExample(isTrusted(event), payload, transport)
        );
        ipcMain.handle(WORKBENCH_CHANNELS.request, (event, payload: unknown) =>
            workbench.send(isTrusted(event), payload)
        );
        ipcMain.handle(WORKBENCH_CHANNELS.load, (event, payload: unknown) => workbench.load(isTrusted(event), payload));
        ipcMain.handle(WORKBENCH_CHANNELS.docs, (event, payload: unknown) => workbench.save(isTrusted(event), payload));
        ipcMain.handle(WORKBENCH_CHANNELS.mock, (event) =>
            isTrusted(event) ? `http://127.0.0.1:${ports.mock}` : null
        );
        if (windows) {
            nativeTheme.on('updated', () => window?.setTitleBarOverlay(windowsOverlay()));
        } else if (!mac) {
            registerWindowControls();
        }

        app.on('activate', () => {
            if (!window) {
                void openWindow().catch(fail);
            }
        });
        await openWindow();
    })
    .catch(fail);
