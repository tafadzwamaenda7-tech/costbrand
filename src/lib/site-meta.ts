import { contactDetails, primaryNumber } from "@/lib/contact-details";
import { assets } from "@/lib/site-assets";

/**
 * Canonical production origin. Override with VITE_SITE_URL when the site is
 * deployed somewhere else (preview domains, staging, custom host).
 */
const configuredSiteUrl = import.meta.env.VITE_SITE_URL?.trim();

export const SITE_URL = (configuredSiteUrl || "https://www.costbrands.co.zw").replace(/\/+$/, "");

export const SITE_NAME = "Costbrand Enterprises (Private) Limited";

export const DEFAULT_DESCRIPTION =
  "From Farm to Market. From Zimbabwe to the World. Costbrand is a Zimbabwean agricultural company bringing together agriculture, horticulture, machinery and international sourcing.";

export const DEFAULT_OG_IMAGE_ALT =
  "Freshly harvested sugar snap peas from Costbrand's Zimbabwean farm.";

export function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export const DEFAULT_OG_IMAGE = absoluteUrl(assets.hero);

export type SiteMetaOptions = {
  /** Canonical route path, e.g. "/horticulture". */
  path?: string;
  /** Use when this route is an alias of another page. */
  canonicalPath?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  /** Keep error and utility pages out of search indexes. */
  noindex?: boolean;
};

export function siteMeta(title: string, description: string, options: SiteMetaOptions = {}) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
  const canonical = absoluteUrl(options.canonicalPath ?? options.path ?? "/");
  const image = absoluteUrl(options.image ?? DEFAULT_OG_IMAGE);
  const imageAlt = options.imageAlt ?? DEFAULT_OG_IMAGE_ALT;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      {
        name: "robots",
        content: options.noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
      },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: options.type ?? "website" },
      { property: "og:url", content: canonical },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: imageAlt },
      { property: "og:locale", content: "en_ZW" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}

export const organizationSchema = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Costbrand",
  url: `${SITE_URL}/`,
  logo: absoluteUrl("/genesis-logo.png"),
  image: DEFAULT_OG_IMAGE,
  description: DEFAULT_DESCRIPTION,
  email: contactDetails.email,
  telephone: primaryNumber.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: contactDetails.address.street,
    addressLocality: contactDetails.address.town,
    addressRegion: contactDetails.address.province,
    addressCountry: "ZW",
  },
  areaServed: ["Zimbabwe", "United Kingdom", "Netherlands", "International"],
} as const;

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
} as const;

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [organizationSchema, websiteSchema],
};
