import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import { sidebar } from "./src/data/sidebar.mjs";

const site = "https://wiki.fluxx.stream";

export default defineConfig({
  site,
  trailingSlash: "never",
  // /page.html rather than /page/index.html, so Cloudflare serves /page without a redirect.
  build: { format: "file" },
  server: { allowedHosts: [".ts.net"] },
  integrations: [
    starlight({
      title: "Fluxx Help",
      description: "How to sign in, watch, and get help with Fluxx.",
      logo: { src: "./src/assets/fluxx-wordmark.webp", alt: "Fluxx Help", replacesTitle: true },
      favicon: "/favicon.png",
      // Our own address, so a new Discord invite only has to be changed in Cloudflare.
      social: [{ icon: "discord", label: "Contact us on Discord", href: "https://chat.fluxx.stream" }],
      head: [
        { tag: "meta", attrs: { property: "og:image", content: `${site}/social-card.png` } },
        { tag: "meta", attrs: { name: "theme-color", content: "#0B0F1A" } },
      ],
      customCss: [
        "@fontsource-variable/inter",
        "@fontsource/exo-2/700.css",
        "./src/styles/fluxx.css",
      ],
      components: { Footer: "./src/components/Footer.astro", MarkdownContent: "./src/components/MarkdownContent.astro" },
      plugins: [starlightLinksValidator({ errorOnRelativeLinks: false })],
      sidebar,
    }),
  ],
});
