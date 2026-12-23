import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Children, isValidElement, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogArt } from "@/lib/blog-art";
import { blogCta } from "@/lib/blog-cta";
import { getAllPosts, getPostBySlug, headingId, splitPost } from "@/lib/blog";
import { site } from "@/lib/site/config";
import { JsonLd, breadcrumbs } from "@/lib/site/structured";
import { PageArtFigure } from "@/components/site/page-shell";
import { BlogCard, formatPostDate } from "./blog-index";
import { BlogStickyBar } from "./blog-sticky-bar";

function plainText(node: ReactNode): string { return Children.toArray(node).map(child => isValidElement<{ children?: ReactNode }>(child) ? plainText(child.props.children) : String(child)).join(""); }

function Prose({ source }: { source: string }) {
  return <div className="article-body"><MDXRemote source={source} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} components={{ h2: ({ children }) => <h2 id={headingId(plainText(children))} className="scroll-mt-28">{children}</h2> }} /></div>;
}

export function BlogPost({ slug }: { slug: string }) {
  const post = getPostBySlug(slug); if (!post) notFound();
  const { meta } = post;
  const url = `${site.url}/blog/${slug}`;
  const art = blogArt(meta.topic, meta.image, meta.title);
  const cta = blogCta(meta.topic);
  const [opening, rest] = splitPost(post.content);
  const related = getAllPosts().filter(item => item.slug !== slug).sort((a, b) => Number(b.topic === meta.topic) - Number(a.topic === meta.topic)).slice(0, 3);
  // A named writer is a person; a post signed by the company is the company's.
  const author = meta.author === site.name ? { "@type": "Organization", name: site.name, url: site.url } : { "@type": "Person", name: meta.author, url: `${site.url}/about` };
  return <article className="site-page post-page">
    <JsonLd data={{ "@type": "Article", headline: meta.title, description: meta.description, datePublished: meta.date, dateModified: meta.updated || meta.date, wordCount: meta.words, inLanguage: "en-US", articleSection: meta.topic, ...(meta.keywords ? { keywords: meta.keywords.join(", ") } : {}), author, publisher: { "@type": "Organization", name: site.name, url: site.url }, mainEntityOfPage: { "@type": "WebPage", "@id": url }, image: new URL(art.src, site.url).toString(), speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".post-desc"] } }} />
    <JsonLd data={breadcrumbs([["Blog", "/blog"], [meta.title, `/blog/${slug}`]])} />
    <Link href="/blog" className="post-back"><ArrowLeft size={14} aria-hidden="true" />All posts</Link>
    <header className="post-header">
      <p className="post-meta">{meta.topic} · <time dateTime={meta.date}>{formatPostDate(meta.date)}</time> · {meta.minutes} min read</p>
      <h1>{meta.title}</h1>
      <p className="post-desc">{meta.description}</p>
      <p className="post-byline">By <Link href="/about" rel="author">{meta.author}</Link>{meta.updated ? <> · Updated <time dateTime={meta.updated}>{formatPostDate(meta.updated)}</time></> : null}</p>
    </header>
    <PageArtFigure art={art} variant="post" />
    <div className="post-grid">
      <div className="post-article">
        <Prose source={opening} />
        {rest && <aside className="post-cta" aria-label={cta.eyebrow}>
          <p className="site-eyebrow">{cta.eyebrow}</p>
          <h2>{cta.headline}</h2>
          <p>{cta.text}</p>
          <div><Button asChild><Link href="/get-access">Get access</Link></Button><Link href={cta.href} className="post-cta-link">See how it works<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        </aside>}
        {rest && <Prose source={rest} />}
      </div>
      {post.toc.length > 1 && <nav className="post-toc" aria-label="On this page"><p>On this page</p>{post.toc.map(item => <a href={`#${item.id}`} key={item.id}>{item.title}</a>)}</nav>}
    </div>
    <aside className="post-cta post-cta--end" aria-label="Get access">
      <p className="site-eyebrow">{cta.eyebrow}</p>
      <h2>{cta.headline}</h2>
      <ul>{cta.features.map(feature => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
      <div><Button asChild><Link href="/get-access">Get access</Link></Button><Link href={cta.href} className="post-cta-link">See how it works<ArrowUpRight size={15} aria-hidden="true" /></Link></div>
    </aside>
    {related.length > 0 && <section className="post-related" aria-labelledby="post-related-title"><h2 id="post-related-title">Keep reading</h2><div className="blog-grid">{related.map(item => <BlogCard post={item} key={item.slug} />)}</div></section>}
    <BlogStickyBar />
  </article>;
}
