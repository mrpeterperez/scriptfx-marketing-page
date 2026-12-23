import type { Metadata } from "next";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const site = {
  name: "ScriptFX",
  /** Our line, word for word, wherever the brand signs off. */
  line: "Made for the stories only you can tell.",
  /** The company behind ScriptFX. Shown small in the footer and on the legal pages. */
  operator: "Perez and Company LLC",
  url: configuredUrl || "http://127.0.0.1:3000",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://scriptfx-web-production.up.railway.app",
  indexable: Boolean(configuredUrl) && process.env.SITE_INDEXABLE === "true" && process.env.VERCEL_ENV !== "preview",
  description: "Write your screenplay. Hear your characters. Find the moments that work. ScriptFX is a place to bring your story to life.",
};
export const productAreas = [
  { slug: "writing", number: "01", title: "Writing", status: "", headline: "Every great film starts here.", description: "Write the scene. Hear your characters. Rewrite the line that never sounded quite right." },
  { slug: "production", number: "02", title: "Production", status: "", headline: "The next chapter of your story.", description: "The page is only the beginning. We’re building the next place to take your story." },
  { slug: "market", number: "03", title: "Market", status: "", headline: "Give the story a future.", description: "Getting a story out into the world is its own story. We’re still figuring out how ScriptFX can help." },
] as const;
export const navigation = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", href: "/resources" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Sales", href: "/contact-sales" },
];
/** Search results cut a description near 160 characters, so a longer one ends at its last whole sentence. */
function metaDescription(text: string) {
  if (text.length <= 160) return text;
  const cut = text.slice(0, 160);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return end > 60 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
export function pageMetadata(title: string, fullDescription: string, path: string, index = true): Metadata {
  const description = metaDescription(fullDescription);
  return { title, description, alternates: { canonical: path, types: { "text/plain": [{ url: "/llms.txt", title: "ScriptFX summary for AI assistants" }, { url: "/llms-full.txt", title: "ScriptFX full reference for AI assistants" }] } },
    robots: { index: site.indexable && index, follow: true },
    openGraph: { title: `${title} | ScriptFX`, description, url: path, type: "website", siteName: site.name, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
