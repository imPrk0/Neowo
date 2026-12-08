import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { _electron as electron, expect, test } from '@playwright/test';
import { startMock } from '../../scripts/mock-server.mjs';

function getElectronPath(): string {
    const require = createRequire(new URL('../../apps/desktop/package.json', import.meta.url));
    const path: unknown = require('electron');
    if (typeof path !== 'string') {
        throw new Error('Electron did not provide an executable path.');
    }
    return path;
}

test('window controls share the workbench topbar', async () => {
    const profile = await mkdtemp(join(tmpdir(), 'neowo-titlebar-e2e-'));
    try {
        const app = await electron.launch({
            executablePath: getElectronPath(),
            chromiumSandbox: true,
            args: ['apps/desktop', `--user-data-dir=${profile}`, '--lang=en-US'],
            env: { ...process.env, VITE_DEV_SERVER_URL: '' }
        });
        try {
            const page = await app.firstWindow();
            await page.locator('.statusbar select').selectOption('en');
            const topbar = page.locator('.topbar');
            const layout = await topbar.evaluate((element) => {
                const { top, height, right } = element.getBoundingClientRect();
                const { paddingLeft, paddingRight } = getComputedStyle(element);
                return { top, height, right, leftInset: parseFloat(paddingLeft), rightInset: parseFloat(paddingRight) };
            });
            expect(layout.top).toBe(0);
            expect(layout.height).toBe(50);
            await expect(topbar).toHaveCSS('app-region', 'drag');
            await expect(topbar.locator('.topbar-actions')).toHaveCSS('app-region', 'no-drag');

            if (process.platform === 'darwin') {
                expect(layout.leftInset).toBeGreaterThan(60);
                expect(layout.rightInset).toBe(15);
            } else if (process.platform === 'win32') {
                expect(layout.leftInset).toBe(15);
                expect(layout.rightInset).toBeGreaterThan(60);
            } else {
                expect(layout.leftInset).toBe(15);
                const controls = topbar.locator('.window-controls');
                await expect(controls.getByRole('button').nth(0)).toHaveAccessibleName('Minimize window');
                await expect(controls.getByRole('button').nth(1)).toHaveAccessibleName('Maximize window');
                await expect(controls.getByRole('button').nth(2)).toHaveAccessibleName('Close window');
                expect(await controls.evaluate((element) => element.getBoundingClientRect().right)).toBe(layout.right);
            }

            await topbar.getByRole('button', { name: 'Import' }).click();
            await expect(page.getByRole('button', { name: 'Import cURL' })).toBeVisible();
        } finally {
            await app.close();
        }
    } finally {
        await rm(profile, { recursive: true, force: true });
    }
});

test('desktop displays the mock response, HTTP error and locale change', async () => {
    const profile = await mkdtemp(join(tmpdir(), 'neowo-e2e-'));
    const mock = await startMock();
    let mockOpen = true;

    try {
        const app = await electron.launch({
            executablePath: getElectronPath(),
            chromiumSandbox: true,
            args: ['apps/desktop', `--user-data-dir=${profile}`, '--lang=en-US'],
            env: { ...process.env, VITE_DEV_SERVER_URL: '', NEOWO_MOCK_PORT: String(mock.port) }
        });
        try {
            const page = await app.firstWindow();
            const language = page.locator('.statusbar select');
            await language.selectOption('en');
            await page.getByRole('link', { name: 'Local example' }).click();
            const invalid = await page.evaluate(() =>
                Reflect.apply(window.neowo.runExample, undefined, [{ kind: 'success', url: '/unexpected' }])
            );
            expect(invalid).toEqual({ ok: false, code: 'invalid' });
            await page.getByRole('button', { name: 'Send successful request' }).click();
            await expect(page.getByText('HTTP 200')).toBeVisible();
            await expect(page.getByText('Hello from Neowo')).toBeVisible();

            await page.getByRole('button', { name: 'Send failing request' }).click();
            await expect(page.getByText('HTTP 503')).toBeVisible();
            await expect(page.getByText('The mock server returned an HTTP error.')).toBeVisible();

            await language.selectOption('ja-jp');
            await expect(page.locator('html')).toHaveAttribute('lang', 'ja-jp');
            await expect(page.getByText('モックサーバーから HTTP エラーが返されました。')).toBeVisible();

            await mock.close();
            mockOpen = false;
            await language.selectOption('en');
            await page.getByRole('button', { name: 'Send successful request' }).click();
            await expect(page.getByText('The mock server is unavailable.', { exact: false })).toBeVisible();
        } finally {
            await app.close();
        }
    } finally {
        if (mockOpen) {
            await mock.close();
        }
        await rm(profile, { recursive: true, force: true });
    }
});

test('request workbench imports a collection, checks its response and exports its reference', async () => {
    const profile = await mkdtemp(join(tmpdir(), 'neowo-workbench-e2e-'));
    const mock = await startMock();
    const target = join(profile, 'reference.html');
    try {
        const app = await electron.launch({
            executablePath: getElectronPath(),
            chromiumSandbox: true,
            args: ['apps/desktop', `--user-data-dir=${profile}`, '--lang=en-US'],
            env: { ...process.env, VITE_DEV_SERVER_URL: '', NEOWO_MOCK_PORT: String(mock.port) }
        });
        try {
            const page = await app.firstWindow();
            await page.locator('.statusbar select').selectOption('en');
            const directory = page.getByRole('complementary', { name: 'Collections' });
            const newRequest = directory.getByRole('button', { name: 'New request' });
            const newTab = page.locator('.request-tabs').getByRole('button', { name: 'New request' });
            const chooser = page.getByRole('dialog', { name: 'New request' });
            const name = page.getByRole('textbox', { name: 'Request name' });
            await expect(name).toHaveValue('Get greeting');
            await expect(newRequest.and(directory.locator('.collection-scroll > :last-child'))).toBeVisible();
            await newRequest.click();
            await expect(chooser.getByRole('button', { name: 'HTTP', exact: true })).toBeFocused();
            await expect(chooser.getByRole('button', { name: 'WebSocket' })).toBeDisabled();
            await page.keyboard.press('Escape');
            await expect(newRequest).toBeFocused();
            await expect(name).toHaveValue('Get greeting');
            await expect(page.locator('.request-tab')).toHaveCount(1);

            await newTab.click();
            await chooser.getByRole('button', { name: 'HTTP', exact: true }).press('Enter');
            await expect(chooser).toBeHidden();
            await expect(name).toHaveValue('Untitled request');
            await expect(page.getByRole('combobox', { name: 'Request URL' })).toHaveValue('');
            await expect(page.locator('.request-tab')).toHaveCount(2);
            const statusPicker = page.getByRole('combobox', { name: /Endpoint status/ });
            await expect(statusPicker).toHaveText('In development');
            await statusPicker.press('Enter');
            const statuses = page.getByRole('listbox').getByRole('option');
            await expect(statuses).toHaveText(['In development', 'Completed', 'Needs changes', 'Deprecated']);
            await expect(page.getByRole('option', { name: 'In development', exact: true })).toBeFocused();
            await page.keyboard.press('ArrowDown');
            await expect(page.getByRole('option', { name: 'Completed', exact: true })).toBeFocused();
            await page.keyboard.press('Enter');
            await expect(statusPicker).toHaveText('Completed');
            const untitledRow = directory.getByRole('button', { name: 'GET Untitled request Completed' });
            await expect(untitledRow.locator('[data-status="completed"]')).toHaveCSS('mask-image', /^url\(/);
            await page.getByRole('button', { name: 'Close request tab Untitled request' }).click();
            await expect(statusPicker).toHaveText('In development');
            await untitledRow.click();
            await expect(statusPicker).toHaveText('Completed');
            await page.getByRole('button', { name: 'Close request tab Untitled request' }).click();

            await expect(page.getByText('No response yet')).toBeVisible();
            const methodPicker = page.getByRole('combobox', { name: 'HTTP method' });
            await expect(methodPicker).toHaveText('GET');
            await methodPicker.click();
            const methods = page.getByRole('listbox').getByRole('option');
            await expect(methods).toHaveText(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS']);
            const getMethod = page.getByRole('option', { name: 'GET', exact: true });
            const postMethod = page.getByRole('option', { name: 'POST', exact: true });
            await expect(getMethod).toHaveAttribute('aria-selected', 'true');
            await postMethod.click();
            await expect(methodPicker).toHaveText('POST');
            await expect(methodPicker).toBeFocused();
            await methodPicker.press('Enter');
            await expect(postMethod).toBeFocused();
            await page.keyboard.press('ArrowUp');
            await expect(getMethod).toBeFocused();
            await page.keyboard.press('Enter');
            await expect(methodPicker).toHaveText('GET');
            await expect(methodPicker).toHaveAttribute('aria-expanded', 'false');
            const getColor = await methodPicker.evaluate((element) => getComputedStyle(element).color);
            await methodPicker.click();
            await methods.getByText('DELETE', { exact: true }).click();
            await expect(methodPicker).toHaveText('DEL');
            await expect(methodPicker).toHaveAccessibleName('HTTP method · DELETE');
            await expect(methodPicker).not.toHaveCSS('color', getColor);
            await expect(directory.getByRole('button', { name: /DEL Get greeting/ })).toBeVisible();
            await expect(page.locator('.request-tab .method-mark')).toHaveText('DEL');
            await methodPicker.click();
            await getMethod.click();
            const brandMark = page.locator('img.brand-mark');
            await expect(brandMark).toBeVisible();
            await expect
                .poll(() => brandMark.evaluate((image: HTMLImageElement) => image.naturalWidth))
                .toBeGreaterThan(0);
            const navigation = page.getByRole('navigation', { name: 'Workspace navigation' });
            const layout = await page
                .locator('.desktop-body')
                .evaluate((element) => Array.from(element.children, (child) => child.getBoundingClientRect().toJSON()));
            expect(layout).toHaveLength(3);
            expect(layout[0].right).toBe(layout[1].left);
            expect(layout[1].right).toBe(layout[2].left);
            expect(layout[2].right).toBe(await page.evaluate(() => window.innerWidth));

            await page.getByRole('button', { name: 'Local environment' }).click();
            await expect(page.getByRole('textbox', { name: 'Base URL' })).toHaveValue(`http://127.0.0.1:${mock.port}`);
            await page.keyboard.press('Escape');
            await expect(page.getByRole('textbox', { name: 'Base URL' })).toBeHidden();
            await page.getByRole('button', { name: 'Design', exact: true }).click();
            await expect(page.getByRole('button', { name: 'Design', exact: true })).toHaveAttribute(
                'aria-pressed',
                'true'
            );
            await expect(page.getByRole('heading', { name: 'Request definition' })).toBeVisible();
            await page.getByRole('button', { name: 'Debug', exact: true }).click();
            await page.getByRole('button', { name: 'Add parameter' }).click();
            await page.getByRole('textbox', { name: 'Parameter', exact: true }).fill('sample');
            const parameterValue = page.getByRole('textbox', { name: 'Value', exact: true });
            await parameterValue.fill('on');
            await parameterValue.press('Tab');
            await expect(page.getByRole('combobox', { name: 'Request URL' })).toHaveValue(
                '{{baseUrl}}/example?sample=on'
            );
            await page.getByRole('button', { name: 'Remove parameter' }).click();
            await page.getByRole('button', { name: 'Send', exact: true }).click();
            await expect(page.getByText('HTTP 200')).toBeVisible();
            await expect(page.getByText('Hello from Neowo')).toBeVisible();
            await page.getByRole('button', { name: 'Raw', exact: true }).click();
            await expect(page.locator('.response-data pre')).toHaveText('{"message":"Hello from Neowo"}');
            const assertions = page.getByRole('button', { name: 'Assertions', exact: true });
            await assertions.click();
            await page.getByRole('button', { name: 'Run assertions' }).click();
            await expect(page.getByText('Passed', { exact: true })).toBeVisible();
            await assertions.click();
            await expect(page.locator('#request-assertions')).toBeHidden();
            await page.getByRole('tab', { name: 'Response headers' }).click();
            await expect(page.getByText('application/json; charset=utf-8')).toBeVisible();

            await newRequest.click();
            const fileChooser = page.waitForEvent('filechooser');
            await chooser.getByRole('button', { name: 'Import collection files' }).click();
            await expect(chooser).toBeHidden();
            await (
                await fileChooser
            ).setFiles({
                name: 'workbench.json',
                mimeType: 'application/json',
                buffer: Buffer.from(
                    JSON.stringify({
                        info: {
                            name: 'Imported API',
                            schema: 'https://example.invalid/json/collection/v2.1.0/collection.json'
                        },
                        item: [{ name: 'Greeting', request: { method: 'GET', url: '{{baseUrl}}/example' } }]
                    })
                )
            });
            await expect(page.getByRole('textbox', { name: 'Request name' })).toHaveValue('Greeting');
            await expect(statusPicker).toHaveText('In development');
            await expect(page.getByText('Imported 1')).toBeVisible();
            await navigation.getByRole('link', { name: 'Tests', exact: true }).click();
            await page.getByLabel('Response body contains').fill('Hello from Neowo');
            await page.getByRole('button', { name: 'Run assertions' }).click();
            await expect(page.getByText('Passed', { exact: true })).toHaveCount(2);
            await navigation.getByRole('link', { name: 'Load test', exact: true }).click();
            await page.getByLabel('Total requests').fill('3');
            await page.getByRole('button', { name: 'Run load test' }).click();
            await expect(page.locator('.metric-grid')).toContainText(/Failed\s*0/);

            await app.evaluate(({ dialog }, filePath) => {
                dialog.showSaveDialog = async () => ({ canceled: false, filePath });
            }, target);
            await page.getByRole('link', { name: 'API docs', exact: true }).click();
            await page.getByRole('button', { name: 'Export HTML' }).click();
            await expect(page.getByText('HTML saved.')).toBeVisible();
            expect(await readFile(target, 'utf8')).toContain('<code>GET /example</code>');

            await page.setViewportSize({ width: 740, height: 580 });
            await navigation.getByRole('link', { name: 'Requests', exact: true }).click();
            await expect(page.getByRole('button', { name: 'Send', exact: true })).toBeInViewport();
            await page.getByRole('button', { name: 'Assertions', exact: true }).click();
            await expect(page.getByRole('spinbutton', { name: 'Expected HTTP status' })).toBeInViewport();
        } finally {
            await app.close();
        }
    } finally {
        await mock.close();
        await rm(profile, { recursive: true, force: true });
    }
});

test('imports cURL and completes the environment, design, cases and documentation workflow', async () => {
    const profile = await mkdtemp(join(tmpdir(), 'neowo-api-workflow-'));
    const mock = await startMock();
    const origin = `http://127.0.0.1:${mock.port}`;
    const output = join(profile, 'workflow.html');
    try {
        const app = await electron.launch({
            executablePath: getElectronPath(),
            chromiumSandbox: true,
            args: ['apps/desktop', `--user-data-dir=${profile}`, '--lang=en-US'],
            env: { ...process.env, VITE_DEV_SERVER_URL: '', NEOWO_MOCK_PORT: String(mock.port) }
        });
        try {
            const page = await app.firstWindow();
            await page.locator('.statusbar select').selectOption('en');
            const importMenu = page.getByRole('button', { name: 'Import', exact: true });
            await importMenu.click();
            await page.getByRole('button', { name: 'Import cURL' }).click();
            const dialog = page.getByRole('dialog', { name: 'Import cURL' });
            const command = dialog.getByRole('textbox', { name: 'cURL command' });
            await command.fill('invalid command');
            await dialog.getByRole('button', { name: 'Import', exact: true }).click();
            await expect(dialog.getByRole('alert')).toBeVisible();
            await dialog.getByRole('button', { name: 'Cancel' }).click();
            await expect(importMenu).toBeFocused();

            await page
                .getByRole('complementary', { name: 'Collections' })
                .getByRole('button', { name: 'New request' })
                .click();
            await page
                .getByRole('dialog', { name: 'New request' })
                .getByRole('button', { name: 'Import cURL' })
                .click();
            await expect(command).toBeFocused();
            await expect(command).toHaveValue('');
            await expect(dialog.getByRole('alert')).toBeHidden();
            await command.fill(`curl '${origin}/example' -H 'Accept: application/json'`);
            await dialog.getByRole('button', { name: 'Import', exact: true }).click();
            await expect(page.getByRole('textbox', { name: 'Request name' })).toHaveValue('/example');
            const url = page.getByRole('combobox', { name: 'Request URL' });
            await expect(url).toHaveValue(`${origin}/example`);
            await expect(page.getByText('No response yet')).toBeVisible();

            await page.getByRole('button', { name: 'Local environment' }).click();
            await page.getByRole('button', { name: 'New environment' }).click();
            await page.getByRole('textbox', { name: 'Environment name' }).fill('QA');
            await page.getByRole('textbox', { name: 'Base URL' }).fill(origin);
            await page.getByRole('textbox', { name: 'Environment variables' }).fill('route=example');
            await page.getByRole('button', { name: 'Save environment' }).click();
            await expect(
                page.getByRole('combobox', { name: 'Active environment' }).locator('option:checked')
            ).toHaveText('QA');
            await page.keyboard.press('Escape');
            const variableList = page.getByRole('listbox', { name: 'Variable suggestions' });
            await url.fill('{');
            await expect(variableList).toBeHidden();
            await url.press('{');
            await expect(variableList.getByRole('option')).toHaveText(['baseUrl', 'route', '$randomInt']);
            await expect(page.locator('.variable-preview')).toContainText(origin);
            await expect(page.locator('.variable-preview')).toContainText('QA');
            await url.press('ArrowDown');
            await expect(variableList.getByRole('option', { name: 'route' })).toHaveAttribute('aria-selected', 'true');
            await url.press('Escape');
            await expect(variableList).toBeHidden();
            await expect(url).toHaveValue('{{');
            await url.pressSequentially(' base');
            await expect(variableList.getByRole('option')).toHaveText(['baseUrl']);
            await url.press('Enter');
            await expect(url).toHaveValue('{{ baseUrl }}');
            await expect(url).toBeFocused();
            await url.pressSequentially('/{{ro');
            await variableList.getByRole('option', { name: 'route' }).click();
            await expect(url).toHaveValue('{{ baseUrl }}/{{route}}');
            await url.pressSequentially('?page={{$rand');
            await expect(variableList.getByRole('option')).toHaveText(['$randomInt']);
            await expect(page.locator('.variable-preview')).toContainText('Built-in');
            await url.press('Enter');
            await url.pressSequentially('1');
            await url.press('ArrowRight');
            await url.pressSequentially('600');
            await expect(url).toHaveValue('{{ baseUrl }}/{{route}}?page={{$randomInt(1,600)}}');
            await url.fill('{{ baseUrl }}/{{route}}');
            const send = page.getByRole('button', { name: 'Send', exact: true });
            await send.click();
            await expect(page.getByText('HTTP 200')).toBeVisible();
            await page.getByRole('button', { name: 'QA', exact: true }).click();
            await page.getByRole('combobox', { name: 'Active environment' }).selectOption('local');
            await page.keyboard.press('Escape');
            await send.click();
            await expect(page.getByText('Check the URL, method, headers and body.')).toBeVisible();
            await page.getByRole('button', { name: 'Local environment' }).click();
            await page.getByRole('combobox', { name: 'Active environment' }).selectOption({ label: 'QA' });
            await page.keyboard.press('Escape');

            await page.getByRole('button', { name: 'Design', exact: true }).click();
            await expect(send).toBeHidden();
            await expect(page.getByRole('button', { name: 'Assertions' })).toBeHidden();
            const definition = page.getByRole('tablist', { name: 'Request definition' });
            await definition.getByRole('tab', { name: 'Body', exact: true }).click();
            await page.getByRole('combobox', { name: 'Content type' }).selectOption('application/json');
            const schema = page.getByRole('table', { name: 'Data structure' });
            await schema.getByRole('button', { name: 'Add child field' }).click();
            const field = schema.getByRole('row').last();
            await field.getByRole('textbox', { name: 'Field name' }).fill('username');
            await field.getByRole('checkbox', { name: 'Required' }).check();
            await page.getByRole('tab', { name: 'Body example', exact: true }).click();
            await page.getByRole('textbox', { name: 'Body example', exact: true }).fill('{"username":"example"}');

            await page.getByRole('button', { name: 'Debug', exact: true }).click();
            await expect(send).toBeVisible();
            await page.getByRole('tab', { name: 'Body', exact: true }).click();
            await expect(page.getByRole('textbox', { name: 'Body', exact: true })).toHaveValue('');
            await page.getByRole('button', { name: 'Design', exact: true }).click();
            await page.getByRole('tablist', { name: 'Request definition' }).getByRole('tab', { name: 'Body' }).click();
            await expect(schema.getByRole('textbox', { name: 'Field name' })).toHaveValue('username');
            await expect(schema.getByRole('row').last().getByRole('checkbox', { name: 'Required' })).toBeChecked();

            await page.getByRole('button', { name: 'Add expected response' }).click();
            await page.getByRole('spinbutton', { name: 'Expected HTTP status' }).fill('201');
            await page.getByRole('textbox', { name: 'Response example body' }).fill('{"designed":"<sample>"}');
            await page.getByRole('button', { name: 'Add expected response' }).click();
            await page.getByRole('textbox', { name: 'Response name' }).fill('Alternative <result>');
            await page.getByRole('spinbutton', { name: 'Expected HTTP status' }).fill('201');
            await expect(page.getByRole('tab', { name: 'Alternative <result> · 201' })).toBeVisible();
            await page.getByRole('tab', { name: 'Expected response · 201' }).click();
            await expect(page.getByRole('textbox', { name: 'Response example body' })).toHaveValue(
                '{"designed":"<sample>"}'
            );
            const navigation = page.getByRole('navigation', { name: 'Workspace navigation' });
            await navigation.getByRole('link', { name: 'Tests', exact: true }).click();
            const status = page.getByRole('spinbutton', { name: 'Expected HTTP status' });
            await expect(status).toHaveValue('201');
            const caseName = page.getByRole('textbox', { name: 'Case name' });
            await caseName.fill('Alternate status');
            await page.getByRole('button', { name: 'Save case' }).click();
            await status.fill('200');
            await caseName.fill('Successful request');
            await page.getByRole('button', { name: 'Save case' }).click();
            await page.getByRole('button', { name: 'Run saved cases' }).click();
            const cases = page.locator('.request-cases');
            await expect(cases.getByText('Passed', { exact: true })).toBeVisible();
            await expect(cases.getByText('Failed', { exact: true })).toBeVisible();

            await navigation.getByRole('link', { name: 'Requests', exact: true }).click();
            await url.fill('{{ baseUrl }}/{{ route }}?key=example-private-value');
            await page.getByRole('button', { name: 'Design', exact: true }).click();
            await page.getByRole('link', { name: 'Preview API docs' }).click();
            await expect(page.getByText('Expected response · HTTP 201 · application/json')).toBeVisible();
            await app.evaluate(({ dialog }, filePath) => {
                dialog.showSaveDialog = async () => ({ canceled: false, filePath });
            }, output);
            await page.getByRole('button', { name: 'Export HTML' }).click();
            await expect(page.getByText('HTML saved.')).toBeVisible();
            const html = await readFile(output, 'utf8');
            expect(html).toContain('<code>GET /{route}</code>');
            expect(html).toContain('Expected response · HTTP 201');
            expect(html).toContain('Alternative &lt;result&gt; · HTTP 201');
            expect(html).toContain('&lt;sample&gt;');
            expect(html).not.toContain('example-private-value');
        } finally {
            await app.close();
        }
    } finally {
        await mock.close();
        await rm(profile, { recursive: true, force: true });
    }
});
