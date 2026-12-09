export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: 'A local-first API engineering workspace',

    nav: {
        home: 'Home',
        docs: 'Docs',
        extensions: 'Extensions',
        about: 'About',
        privacy: 'Privacy',
        conduct: 'Code of Conduct',
        download: 'Download'
    },
    docs: {
        group: 'Get started',
        overview: 'Overview',
        example: 'Local request example',
        menu: 'Menu',
        outline: 'On this page',
        top: 'Return to top',
        prev: 'Previous page',
        next: 'Next page',
        languages: 'Change language',
        closeLanguages: 'Close language picker',
        skip: 'Skip to content'
    },
    cookies: {
        settings: 'Cookie settings',
        title: 'Analytics cookies',
        description:
            'With your permission, we use Google Analytics to understand how people use this website and its documentation.',
        reject: 'Reject analytics',
        accept: 'Allow analytics',
        close: 'Close'
    },
    appearance: {
        label: 'Appearance',
        auto: 'Follow system',
        light: 'Light mode',
        dark: 'Dark mode'
    },
    home: {
        title: 'A local-first',
        accent: 'API workspace.',
        intro: 'Design, debug, and test APIs in one workspace. Organize requests in collections and turn your endpoint definitions into shareable documentation.',
        readDocs: 'Read the docs',
        preview: 'Local request preview',
        workspace: 'Workspace',
        example: 'Local example',
        success: 'Successful request',
        failure: 'Failing request',
        request: 'Request',
        response: 'Response',
        send: 'Send',
        headers: 'Headers',
        heading: 'API development in one workspace',
        available: 'Available in the desktop workbench',
        features: [
            {
                title: 'Design endpoints',
                body: 'Define methods, paths, parameters, and example responses as you build your API collection.'
            },
            {
                title: 'Debug HTTP requests',
                body: 'Switch environments, configure authentication, and inspect response headers and bodies alongside your request.'
            },
            {
                title: 'Check responses and run load tests',
                body: 'Check status codes and response content, and run basic load tests with configurable concurrency.'
            },
            {
                title: 'Generate API documentation',
                body: 'Export endpoint descriptions and example responses as standalone HTML documentation.'
            }
        ],
        roadmap: 'On the roadmap',
        planned: [
            {
                title: 'Automated test suites',
                body: 'Combine request checks into repeatable suites for validating API behavior across environments.'
            },
            {
                title: 'Mock APIs',
                body: 'Serve example responses from endpoint definitions so frontend and backend work can proceed independently.'
            },
            {
                title: 'Capture traffic and generate endpoints',
                body: 'Inspect captured HTTP traffic and turn selected requests into editable endpoints in a collection.'
            },
            {
                title: 'Connect AI tools through MCP',
                body: 'Let authorized AI clients discover and call API tools through Model Context Protocol (MCP), within the permissions you grant.'
            }
        ],
        storageHeading: 'Choose where your projects live',
        storage: [
            {
                title: 'Local storage',
                body: 'Keep core desktop workflows on your device without an account or desktop telemetry. The planned project format uses local files that can live in folders synced by iCloud Drive or OneDrive.'
            },
            {
                title: 'Hosted cloud · Planned',
                body: 'Opt in to server-backed project sync and team collaboration. Project data is uploaded only with your authorization.'
            },
            {
                title: 'Self-hosted server · Planned',
                body: 'Run the collaboration server on your own infrastructure and manage access and backups yourself.'
            }
        ],
        openHeading: 'Open source under the MIT License',
        openBody: 'Neowo’s source code is public. Read, modify, and redistribute it under the MIT License.',
        source: 'View source code'
    },
    download: {
        title: 'Download Neowo',
        intro: 'Choose your operating system and look for the package for your processor.',
        platform: 'Operating system',
        sourceTitle: 'Run Neowo from source',
        sourceBody: 'Follow the local request guide to start the desktop app and try it with a mock server.',
        sourceLink: 'Open the local setup guide'
    },
    extensions: {
        browser: 'Browser extensions',
        ide: 'IDE extensions',
        unavailable: 'Not yet available'
    },
    sourcePolicy: 'Read the repository Code of Conduct',
    product: 'Product',
    footer: {
        iconCredits: 'Icon credits',
        license: 'MIT License',
        features: 'Features',
        resources: 'Resources',
        community: 'Community',
        legal: 'Legal',
        contribute: 'Contribute',
        reportIssue: 'Report an issue'
    }
};
