import type { APIRoute } from "astro";

export const prerender = true;

export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;

  if (!site) {
    throw new Error("Set the production site URL in astro.config.mjs to generate robots.txt.");
  }

  return new Response(`User-agent: *
Allow: /

Sitemap: ${new URL("/sitemap.xml", site).href}
`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
