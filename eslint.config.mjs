import vue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';

export default [
    {
        ignores: [
            '**/dist/**',
            '**/out/**',
            '**/release/**',
            '**/.turbo/**',
            '**/.vitepress/cache/**',
            '**/target/**',
            'coverage/**',
            'test-results/**',
            'playwright-report/**'
        ]
    },
    ...tseslint.configs.recommended,
    ...vue.configs['flat/recommended'],
    {
        files: ['**/*.vue'],
        languageOptions: { parserOptions: { parser: tseslint.parser, extraFileExtensions: ['.vue'] } },
        rules: {
            'vue/multi-word-component-names': ['error', { ignores: ['App'] }],
            'vue/html-indent': 'off',
            'vue/max-attributes-per-line': 'off',
            'vue/singleline-html-element-content-newline': 'off'
        }
    },
    {
        files: ['apps/desktop/src/**/*.vue'],
        rules: {
            'vue/html-self-closing': ['warn', { html: { void: 'always', normal: 'always', component: 'always' } }]
        }
    },
    {
        files: ['apps/docs/**/*.vue'],
        rules: { 'vue/html-self-closing': ['error', { html: { void: 'always' } }] }
    },
    {
        files: ['**/*.{ts,mts,vue}'],
        rules: { '@typescript-eslint/consistent-type-imports': 'error' }
    },
    {
        files: ['apps/desktop/src/renderer/**/*.{ts,vue}', 'packages/{contracts,core,i18n,ui,utils}/src/**/*.{ts,vue}'],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['node:*', 'electron', 'electron/*', '@neowo/network', '@neowo/network/*', 'undici'],
                            message: 'Use the public contract or an injected interface for privileged operations.'
                        }
                    ]
                }
            ]
        }
    }
];
