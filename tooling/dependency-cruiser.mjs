const workspaceDependencies = {
    contracts: [],
    core: [],
    i18n: ['utils'],
    network: ['core'],
    ui: [],
    utils: []
};
const portable = '^(packages/(contracts|core|i18n|ui|utils)/src|apps/desktop/src/renderer)/';

export default {
    forbidden: [
        {
            name: 'no-unresolved-imports',
            severity: 'error',
            from: {},
            to: { couldNotResolve: true, pathNot: '^virtual:uno\\.css$' }
        },
        {
            name: 'no-cycles',
            severity: 'error',
            from: {},
            to: { circular: true }
        },
        {
            name: 'no-privileged-imports',
            severity: 'error',
            from: { path: portable },
            to: {
                path: '(^|/)(electron|undici)(/|$)|^packages/network/|^apps/desktop/src/(main|preload)/'
            }
        },
        {
            name: 'no-platform-builtins',
            severity: 'error',
            from: { path: portable },
            to: { dependencyTypes: ['core'] }
        },
        ...Object.entries(workspaceDependencies).map(([name, dependencies]) => ({
            name: `${name}-workspace-dependencies`,
            severity: 'error',
            from: { path: `^packages/${name}/src/` },
            to: { path: '^packages/', pathNot: `^packages/(${[name, ...dependencies].join('|')})/` }
        })),
        {
            name: 'packages-do-not-import-apps',
            severity: 'error',
            from: { path: '^packages/' },
            to: { path: '^apps/' }
        },
        {
            name: 'protected-preload',
            severity: 'error',
            from: { path: '^apps/desktop/src/preload/' },
            to: { path: '^packages/(?!contracts/)|^apps/desktop/src/(main|renderer)/' }
        }
    ],
    options: {
        tsPreCompilationDeps: true,
        doNotFollow: { path: '(^|/)node_modules/|/dist/' },
        enhancedResolveOptions: {
            exportsFields: ['exports'],
            conditionNames: ['types', 'import', 'node', 'default'],
            extensions: ['.ts', '.mts', '.js', '.mjs', '.json', '.vue', '.css']
        }
    }
};
