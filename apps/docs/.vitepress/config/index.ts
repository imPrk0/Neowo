import { defineConfigWithTheme, type DefaultTheme } from 'vitepress';
import { appearanceScript } from '../appearance';
import enUS from '../content/en-us';
import locales from './locales';
import vite from './vite.config';

const base: string = process.env.NEOWO_DOCS_BASE?.replace(/\/?$/, '/') ?? '/';
const repository = process.env.NEOWO_DOCS_REPOSITORY ?? process.env.GITHUB_REPOSITORY;
const repositoryUrl =
    repository && /^[a-z\d][a-z\d-]*\/[a-z\d_.-]+$/i.test(repository) ? `https://github.com/${repository}` : null;

// Shared by the website footer and documentation navigation. Leave a link empty to hide it.
const socialLinks = [
    { icon: 'github', ariaLabel: 'GitHub', link: repositoryUrl ?? 'https://github.com/imPrk0/Neowo' },
    { icon: 'discord', ariaLabel: 'Discord', link: 'https://discord.gg/7CYgHHEfmv' }
] satisfies DefaultTheme.SocialLink[];
const activeSocialLinks = socialLinks.filter(({ link }) => link.trim());

export default defineConfigWithTheme<DefaultTheme.Config & { repositoryUrl?: string }>({
    title: enUS.title,
    description: enUS.description,
    titleTemplate: enUS.titleTemplate,

    base,
    cleanUrls: true,
    appearance: false,
    head: [
        ['script', { id: 'check-dark-mode' }, appearanceScript],
        ['link', { rel: 'icon', type: 'image/png', href: `${base}neowo-icon.png` }]
    ],
    locales,
    vite,
    themeConfig: {
        logo: {
            src: '/neowo-icon.png',
            alt: ''
        },
        ...(repositoryUrl ? { repositoryUrl } : {}),
        ...(activeSocialLinks.length ? { socialLinks: activeSocialLinks } : {})
    },

    transformPageData(page, { siteConfig }) {
        const { relativePath } = page;
        if (relativePath !== 'guide/local-request.md' && !relativePath.startsWith('en-UK/')) return;

        const targetPath =
            relativePath === 'guide/local-request.md'
                ? 'docs/local-request'
                : relativePath
                      .replace(/^en-UK\//, 'en-GB/')
                      .replace(/(^|\/)index\.md$/, '$1')
                      .replace(/\.md$/, '');
        const target = `${siteConfig.site.base}${targetPath}`;
        page.frontmatter.head = [
            ['meta', { 'http-equiv': 'refresh', content: `0; url=${target}` }],
            ['meta', { name: 'robots', content: 'noindex' }]
        ];
    }
});
