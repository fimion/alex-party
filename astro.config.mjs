import {defineConfig} from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
import vue from "@astrojs/vue";
// https://astro.build/config
import netlify from "@astrojs/netlify";

import {viteStaticCopy} from "vite-plugin-static-copy";

// https://astro.build/config
export default defineConfig({
    site: "https://alex.party",
    markdown: {
        syntaxHighlight: "prism",
    },
    integrations: [mdx(), sitemap(), vue()],
    output: "static",
    adapter: netlify({
        devFeatures: {
            environmentVariables: false,
            images: true,
            edgeFunctions: false,
        },
    }),
    server: {
        host: "0.0.0.0",
    },
    vite: {
        plugins: [viteStaticCopy({
            targets: [
                {
                    src: "node_modules/xslt-polyfill/xslt-polyfill.min.js",
                    dest: "rss",
                    rename: {stripBase: 2},
                }
            ],
        })]
    }
});
