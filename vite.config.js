import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    {
      name: "social-preview-origin",
      transformIndexHtml(html) {
        const host =
          process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
        if (!host) return html;
        const origin = new URL("https://" + host).origin;
        return {
          html: html.replaceAll(
            "https://raw.githubusercontent.com/fredabila/bernard-kumi/main/public/social-preview.jpg",
            origin + "/social-preview.jpg",
          ),
          tags: [
            { tag: "link", attrs: { rel: "canonical", href: origin + "/" } },
            {
              tag: "meta",
              attrs: { property: "og:url", content: origin + "/" },
            },
          ],
        };
      },
    },
  ],
});
