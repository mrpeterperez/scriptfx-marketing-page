import Image from "next/image";
import Link from "next/link";
import { blogArt } from "@/lib/blog-art";
import { getAllPosts, type BlogPostMeta } from "@/lib/blog";

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** One post as a card: its picture, when it ran and how long it takes, then its title. */
export function BlogCard({ post }: { post: BlogPostMeta }) {
  const art = blogArt(post.topic, post.image, post.title);
  return <Link className="blog-card" href={`/blog/${post.slug}`} data-visual-reveal>
    <figure className="blog-card-art"><Image src={art.src} alt="" width={art.width} height={art.height} sizes="(min-width: 800px) 380px, 100vw" /></figure>
    <div className="blog-card-copy"><p className="site-eyebrow"><time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.minutes} min read</p><h2>{post.title}</h2><span>{post.topic}</span></div>
  </Link>;
}

export function BlogIndex() {
  const posts = getAllPosts();
  return <section className="editorial-page">
    <header className="editorial-heading"><p className="site-eyebrow">ScriptFX Blog</p><h1>A little perspective<br />for the next draft.</h1><p>Practical notes on scenes, dialogue, and hearing your writing in a new way.</p></header>
    <div className="blog-grid">{posts.map(post => <BlogCard post={post} key={post.slug} />)}</div>
  </section>;
}
