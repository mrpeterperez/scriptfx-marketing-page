import type { Metadata } from "next";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { blogArt } from "@/lib/blog-art";
import { BlogPost } from "@/components/blog";
import { pageMetadata } from "@/lib/site/config";
export const dynamicParams = false;
export function generateStaticParams() { return getAllPosts().map(post => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const { meta } = post;
  const base = pageMetadata(meta.title, meta.description, `/blog/${slug}`);
  const image = blogArt(meta.topic, meta.image).src;
  return { ...base, keywords: meta.keywords, authors: [{ name: meta.author, url: "/about" }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: meta.date, modifiedTime: meta.updated || meta.date, authors: [meta.author], section: meta.topic, tags: meta.keywords, images: [image] },
    twitter: { ...base.twitter, images: [image] } };
}
export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) { return <BlogPost slug={(await params).slug} />; }
