// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static site for now. The Cloudflare adapter is added in M4,
// when the enquiry endpoint needs server code.
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";

export default defineConfig({
  site: isGitHubPages ? "https://kozhirarif-cyber.github.io" : "https://enerzacorporation.com",
  base: isGitHubPages ? "/enerza-website-v2/" : "/",
  trailingSlash: "ignore",
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
