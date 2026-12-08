import type { Documentation } from '@neowo/contracts';
import { workbenchMessages } from '@neowo/i18n';

function escapeHtml(value: string) {
    return value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

export function renderDocumentation({ title, entries, locale }: Documentation): string {
    const heading = escapeHtml(title);
    const labels = workbenchMessages[locale];
    return `<!doctype html>
<html lang="${escapeHtml(locale)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; form-action 'none'">
<title>${heading}</title>
</head>
<body>
<main>
<h1>${heading}</h1>
${entries
    .map(
        ({ name, method, path, description, responses = [] }) => `<section>
<h2>${escapeHtml(name)}</h2>
<p><code>${method} ${escapeHtml(path)}</code></p>
${description ? `<p>${escapeHtml(description).replaceAll('\n', '<br>')}</p>` : ''}
${responses
    .map(
        ({
            name,
            status,
            contentType,
            body
        }) => `<h3>${escapeHtml(name || labels.expectedResponse)} · HTTP ${status}</h3>
<p><code>${escapeHtml(contentType)}</code></p>
${body ? `<pre>${escapeHtml(body)}</pre>` : ''}`
    )
    .join('\n')}
</section>`
    )
    .join('\n')}
</main>
</body>
</html>\n`;
}
