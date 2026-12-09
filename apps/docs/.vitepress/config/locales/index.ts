import { locales } from '../../content/locales';
import type { DefaultTheme, LocaleConfig } from 'vitepress';

export default Object.fromEntries(
    locales.map(({ key, languageTag, label, prefix, copy: { nav, docs, description } }) => [
        key,
        {
            lang: languageTag,
            label,
            description,
            themeConfig: {
                nav: [
                    { text: nav.home, link: `${prefix}/` },
                    { text: nav.docs, link: `${prefix}/docs/`, activeMatch: `^${prefix}/docs(?:/|$)` },
                    { text: nav.extensions, link: `${prefix}/extensions` },
                    { text: nav.about, link: `${prefix}/about` },
                    { text: nav.download, link: `${prefix}/download` }
                ],
                sidebar: {
                    [`${prefix}/docs/`]: [
                        {
                            text: docs.group,
                            items: [
                                { text: docs.overview, link: `${prefix}/docs/` },
                                { text: docs.example, link: `${prefix}/docs/local-request` }
                            ]
                        }
                    ]
                },
                sidebarMenuLabel: docs.menu,
                outline: { label: docs.outline },
                returnToTopLabel: docs.top,
                docFooter: { prev: docs.prev, next: docs.next },
                langMenuLabel: docs.languages,
                skipToContentLabel: docs.skip
            }
        }
    ])
) satisfies LocaleConfig<DefaultTheme.Config>;
