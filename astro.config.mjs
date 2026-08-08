// @ts-check
import { defineConfig } from "astro/config";

// Static site — tidak butuh adapter. Vercel akan auto-detect Astro.
export default defineConfig({
  output: "static",
  site: "https://support.vercel.app", // TODO: ganti dengan URL Vercel kamu setelah deploy
});
