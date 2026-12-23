import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { site } from "@/lib/site/config";
import { publicRoutes } from "@/lib/site/routes";
import { getAllPosts } from "@/lib/blog";

/** How much each kind of page matters next to the others, for crawlers deciding where to start. */
function priority(path: string) {
  if (path === "/") return 1;
  if (path === "/pricing" || path === "/products" || path === "/enterprise") return 0.9;
  if (path.startsWith("/products/") || path.startsWith("/solutions")) return 0.8;
  if (path === "/privacy" || path === "/terms") return 0.3;
  return 0.6;
}

/** Stays empty until the site is switched to indexable, so nothing is advertised to crawlers before launch. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  const built = new Date().toISOString().slice(0, 10);
  return [
    ...publicRoutes.map(path => ({ url: new URL(path, site.url).toString(), lastModified: built, changeFrequency: path === "/" || path === "/blog" ? "weekly" as const : "monthly" as const, priority: priority(path) })),
    ...getAllPosts().map(post => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post.updated || post.date, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
