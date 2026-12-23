import { BlogIndex } from "@/components/blog";
import { pageMetadata } from "@/lib/site/config";
const base = pageMetadata("Screenwriting blog", "Practical notes on writing scenes, revising dialogue, and preparing a table read.", "/blog");
export const metadata = { ...base, alternates: { ...base.alternates, types: { ...base.alternates?.types, "application/rss+xml": [{ url: "/blog/rss.xml", title: "ScriptFX Blog" }] } } };
export default function BlogIndexPage() { return <BlogIndex />; }
