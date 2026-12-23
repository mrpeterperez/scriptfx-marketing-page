import { getAllPosts } from "@/lib/blog";
import { site } from "@/lib/site/config";

export const dynamic = "force-static";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The blog as an RSS feed, newest first, for readers and anything that follows the site. */
export function GET() {
  const items = getAllPosts().map(post => `<item><title>${escape(post.title)}</title><link>${site.url}/blog/${post.slug}</link><guid>${site.url}/blog/${post.slug}</guid><pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate><category>${escape(post.topic)}</category><description>${escape(post.description)}</description></item>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${site.name} Blog</title><link>${site.url}/blog</link><description>Practical notes on scenes, dialogue, and hearing your writing in a new way.</description><language>en-us</language>${items}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
