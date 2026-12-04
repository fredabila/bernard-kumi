import { defineConfig } from "vite";

const pages = {
  about: [
    "About",
    "Professional background, credentials and consultancy assignments of Professor Bernard Kumi-Boateng.",
  ],
  services: [
    "Services",
    "Explore land surveying, environmental assessment and resettlement consultancy services in Ghana.",
  ],
  gallery: [
    "Gallery",
    "Explore field photographs and maps from community engagement, land mapping and environmental work.",
  ],
};
export default defineConfig({
  plugins: [
    {
      name: "consultancy-pages",
      enforce: "post",
      generateBundle(_, bundle) {
        const home = bundle["index.html"];
        const original = home.source;
        const host =
          process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
        function withOrigin(html, path) {
          if (!host) return html;
          const origin = new URL("https://" + host).origin;
          return html
            .replaceAll(
              "https://raw.githubusercontent.com/fredabila/bernard-kumi/main/public/social-preview.jpg",
              origin + "/social-preview.jpg",
            )
            .replace(
              "</head>",
              '<link rel="canonical" href="' +
                origin +
                path +
                '"><meta property="og:url" content="' +
                origin +
                path +
                '"></head>',
            );
        }
        home.source = withOrigin(original, "/");
        for (const [slug, [title, description]] of Object.entries(pages)) {
          const html = original
            .replaceAll(
              "Professor Bernard Kumi-Boateng · Geospatial Consultancy",
              title + " · Professor Bernard Kumi-Boateng",
            )
            .replaceAll(
              "Geospatial consultancy in Ghana for cadastral surveying, land access, compensation, environmental assessment and resettlement planning.",
              description,
            );
          this.emitFile({
            type: "asset",
            fileName: slug + "/index.html",
            source: withOrigin(html, "/" + slug + "/"),
          });
        }
      },
    },
  ],
});
