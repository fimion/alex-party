---
layout: ../../layouts/BlogPost.astro
title: 'Fixing Astro XSLT Rendering'
pubDate: 2026-12-21T14:22:00
draft: false
rssOnly: false
style: ""
---

Chrome 158 (November 17th, 2026) dropped support for rendering XSLT stylesheets. This is very sad news for those of us who have put time and energy into styling ours. However, there is a very easy solution to implement in astro.

<!-- break -->

### TL;DR

Do the following for your astro project:

#### 1. Install Dependencies

```bash
npm install xslt-polyfill vite-plugin-static-copy
```

#### 2. Edit `astro.config.{js|mjs|ts}`

```ts
import {defineConfig} from "astro/config";
import {viteStaticCopy} from "vite-plugin-static-copy";

export default defineConfig({
   // ...
    vite:{
        plugins:[
            viteStaticCopy({
                targets:[
                    {
                        // This is the file we want to copy
                        src: "node_modules/xslt-polyfill/xslt-polyfill.min.js",
                        // this is the destination folder withing the build.
                        // so the file will live at https://example.com/rss/...
                        dest: "rss",
                        // This removes `node_modules/xslt-polyfill/` from the output path
                        rename: {stripBase: 2},
                    },
                ]
            })
        ]
    }
   // ... 
});

```

#### 3. Edit your `@astrojs/rss` setup


```ts 
// rss.xml.ts
import rss from '@astrojs/rss';

export const GET = async () => {
    return rss({
        // ... your stuff here
        customData:`<script xmlns="http://www.w3.org/1999/xhtml">window.xsltUsePolyfillOnlyIfNeeded = true;</script>
<script src="/rss/xslt-polyfill.min.js" xmlns="http://www.w3.org/1999/xhtml"></script>`,
    })
}
```

### Longer Explanation

Since an RSS feed is a valid XML document, we can use the [`XHTML namespace`](https://www.w3.org/TR/xhtml1/) to allow a `<script />` tag to run inside our RSS feed. [Mason Freed](https://github.com/mfreed7/) maintains an [XSLT 1.0 polyfill](https://github.com/mfreed7/xslt_polyfill) that will run within an rss feed. 

We need to make sure the polyfill gets moved to our build assets, which we do by using the `vite-plugin-static-copy` package which will copy the needed file out of our `node_modules` folder and into the build area so it can be used by the browser.

You can see the result in Chromium based browsers now over at my [RSS feed](/rss.xml).