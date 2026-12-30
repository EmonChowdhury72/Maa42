import { defineConfig } from "astro/config";

// This export has no alternative contact form or backend mode.
export default defineConfig({
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
  output: "static",
  outDir: "./artifacts/rc1/web",
  integrations: [
    {
      name: "maa42-corporate-contact",
      hooks: {
        "astro:config:setup": ({ injectRoute }) => {
          injectRoute({
            pattern: "/contact",
            entrypoint: "./src/routes/contact.astro",
          });
        },
      },
    },
  ],
});
