// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
	site: "https://veriscopeadvisory.com",
	trailingSlash: "never",
	integrations: [
		sitemap({
			filter: (page) => !page.endsWith(".txt"),
			serialize(item) {
				item.changefreq = "monthly";
				item.priority = 1;
				return item;
			},
		}),
	],
	vite: {
		plugins: [tailwindcss()],
	},
});