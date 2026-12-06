import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { renderSitemap, sitemapEntries } from "@/lib/sitemap";
import { SITE_NAME, SITE_URL, siteMeta, siteStructuredData } from "@/lib/site-meta";

const aliases = [
  "/about-us",
  "/our-products",
  "/production-and-global-sourcing",
  "/privacy-policy",
  "/terms-and-conditions",
  "/404",
];

describe("SEO metadata", () => {
  it("builds an absolute canonical URL and social tags for a page", () => {
    const head = siteMeta("Horticulture", "Fresh produce.", { path: "/horticulture" });

    const canonical = head.links.find((link) => link.rel === "canonical");
    const ogUrl = head.meta.find((meta) => "property" in meta && meta.property === "og:url");
    const title = head.meta.find((meta) => "title" in meta);

    expect(canonical?.href).toBe(`${SITE_URL}/horticulture`);
    expect(ogUrl?.content).toBe(`${SITE_URL}/horticulture`);
    expect(title?.title).toBe(`Horticulture — ${SITE_NAME}`);
  });

  it("points alias routes at their canonical page", () => {
    const head = siteMeta("About Us", "About Costbrand.", {
      path: "/about-us",
      canonicalPath: "/about",
    });

    const canonical = head.links.find((link) => link.rel === "canonical");
    expect(canonical?.href).toBe(`${SITE_URL}/about`);
  });

  it("marks error pages as noindex", () => {
    const head = siteMeta("Page not found", "Not found.", { path: "/404", noindex: true });
    const robots = head.meta.find((meta) => "name" in meta && meta.name === "robots");

    expect(robots?.content).toBe("noindex, follow");
  });

  it("publishes organization and website structured data", () => {
    const types = siteStructuredData["@graph"].map((node) => node["@type"]);

    expect(types).toEqual(["Organization", "WebSite"]);
  });
});

describe("sitemap", () => {
  it("lists unique canonical routes and excludes aliases", () => {
    const paths = sitemapEntries.map((entry) => entry.path);

    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain("/");
    expect(paths).toContain("/horticulture");
    for (const alias of aliases) expect(paths).not.toContain(alias);
  });

  it("renders a valid absolute sitemap for every entry", () => {
    const xml = renderSitemap();

    expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    for (const entry of sitemapEntries) {
      expect(xml).toContain(`<loc>${SITE_URL}${entry.path}</loc>`);
    }
  });

  it("publishes the same sitemap as a static public file", () => {
    const publicSitemap = readFileSync("public/sitemap.xml", "utf8").replace(/\r\n/g, "\n");

    expect(publicSitemap).toBe(renderSitemap("https://costbrand.com"));
  });
});
