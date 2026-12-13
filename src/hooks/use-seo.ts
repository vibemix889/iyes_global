import { useEffect } from "react";

export const SITE_URL = "https://iyes.global";
export const SITE_NAME = "IYES - International Youth Empowerment Summit";
export const DEFAULT_IMAGE = `${SITE_URL}/images/iyes-2027-og.jpg`;
export const DEFAULT_IMAGE_ALT =
  "IYES 2027: The Difference Maker. Monday 8th to Friday 12th March 2027, UPSA Auditorium, Accra, Ghana";

interface SeoOptions {
  /** Page title, without the site name (it is appended). Omit for the home page. */
  title?: string;
  description: string;
  /** Path of the page, e.g. "/about". Used for the canonical URL and og:url. */
  path: string;
  /** Absolute URL, or a path on this site. Defaults to the IYES 2027 artwork. */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  /** Keep the page out of search results (e.g. 404). */
  noIndex?: boolean;
}

const absoluteUrl = (url: string) =>
  /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/**
 * Sets the document title and the description, canonical, Open Graph and
 * Twitter tags for the current page.
 *
 * Search engines (Google, Bing) run JavaScript and pick these up. Most social
 * apps (WhatsApp, Facebook, LinkedIn, X) do not: link previews always use the
 * defaults in index.html, so keep those in step with the home page.
 */
export const useSeo = ({
  title,
  description,
  path,
  image = DEFAULT_IMAGE,
  imageAlt = DEFAULT_IMAGE_ALT,
  type = "website",
  noIndex = false,
}: SeoOptions) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | IYES` : SITE_NAME;
    const url = absoluteUrl(path);
    const imageUrl = absoluteUrl(image);

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("name", "robots", noIndex ? "noindex, follow" : "index, follow");
    setCanonical(url);

    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", type);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:image:alt", imageAlt);

    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
    setMeta("name", "twitter:image:alt", imageAlt);
  }, [title, description, path, image, imageAlt, type, noIndex]);
};
