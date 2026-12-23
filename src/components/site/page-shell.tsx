import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export type PageArt = { src: string; alt: string; width: number; height: number };

export function PageArtFigure({ art, variant }: { art: PageArt; variant?: "post" }) {
  return <figure className={`page-art${variant ? ` page-art--${variant}` : ""}`} data-visual-reveal><Image src={art.src} alt={art.alt} width={art.width} height={art.height} sizes="(min-width: 1240px) 1176px, 100vw" priority /></figure>;
}

export function PageShell({ eyebrow, title, description, children, art }: {
  eyebrow: string; title: string; description: string; children?: React.ReactNode; art?: PageArt;
}) {
  return <div className="site-page"><div className="site-page-hero"><header className="site-page-header"><p className="site-eyebrow">{eyebrow}</p><h1>{title}</h1><p className="site-description">{description}</p></header>{art ? <PageArtFigure art={art} /> : null}</div><div className="site-page-content">{children}</div></div>;
}

export function SiteCTA() {
  return <aside className="site-cta"><div><p className="site-eyebrow">Your next chapter</p><h2>Start with a story.</h2><p>Writing. Production. Market.</p></div><Button asChild><Link href="/get-access">Get access</Link></Button></aside>;
}
