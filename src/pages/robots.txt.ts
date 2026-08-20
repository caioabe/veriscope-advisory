import type { APIRoute } from "astro";
import { robotsTxt, SITE_URL } from "../data/site";

export const GET: APIRoute = ({ site }) => {
	const origin = site ?? new URL(SITE_URL);
	const sitemapUrl = new URL("sitemap-index.xml", origin).toString();

	return new Response(robotsTxt(sitemapUrl), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
};
