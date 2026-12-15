// Configuration Astro du site www.boa-research.com : site statique, français à la racine, anglais sous /en/.
import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import { remarkExcerpt, remarkInternalLinks, remarkImagePaths } from './src/utils/remark.mjs'
import { LANGUAGES, DEFAULT_LANGUAGE } from './src/utils/languages.mjs'

export default defineConfig({
    site: 'https://www.boa-research.com',
    output: 'static',
    // Adresses terminées par « / » (dossier/index.html), comme sous Gatsby
    trailingSlash: 'always',
    build: { format: 'directory' },
    // Styles des composants limités par une classe (.astro-xxxx)
    scopedStyleStrategy: 'class',
    // Liste des langues centralisée (src/utils/languages.mjs) ; les adresses sont calculées par src/utils/paths.js
    i18n: {
        locales: LANGUAGES,
        defaultLocale: DEFAULT_LANGUAGE,
        routing: { prefixDefaultLocale: false },
    },
    markdown: {
        // Rendu Markdown par remark/rehype (comme gatsby-transformer-remark) : pas de typographie automatique
        // (guillemets, tirets), pas de coloration syntaxique.
        processor: unified({
            gfm: true,
            smartypants: false,
            remarkPlugins: [remarkExcerpt, remarkInternalLinks, remarkImagePaths],
        }),
        syntaxHighlight: false,
    },
})
