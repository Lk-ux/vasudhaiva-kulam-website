import type { APIRoute } from "astro";
import { causes } from "../data/causes";

export const prerender = true;

const publicPaths = [
  "/",
  "/about",
  "/cause/",
  "/contact",
  "/donate",
  "/join",
  "/privacy",
];

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export const GET: APIRoute = () => {
  const site = import.meta.env.SITE;

  if (!site) {
    throw new Error("Set the production site URL in astro.config.mjs to generate the sitemap.");
  }

  const paths = [...publicPaths, ...causes.map((cause) => `/cause/${cause.slug}`)];
  const entries = paths
    .map((path) => `  <url>\n    <loc>${escapeXml(new URL(path, site).href)}</loc>\n  </url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
