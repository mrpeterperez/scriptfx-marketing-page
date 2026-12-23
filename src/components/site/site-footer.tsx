"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { footerLinks } from "@/lib/footer-links";
import { site } from "@/lib/site/config";
/** The United States flag, drawn small for the footer's origin line. */
function UsFlag() {
  return <svg width="22" height="15" viewBox="0 0 22 15" aria-hidden="true">
    <rect width="22" height="15" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map(row => <rect key={row} y={row * 15 / 13} width="22" height={15 / 13} fill="#b22234" />)}
    <rect width="9.4" height={15 * 7 / 13} fill="#3c3b6e" />
    {[0, 1, 2, 3].flatMap(row => [0, 1, 2, 3, 4].map(column => <circle key={`${row}-${column}`} cx={1.3 + column * 1.7} cy={1.2 + row * 1.9} r=".42" fill="#fff" />))}
  </svg>;
}

export function SiteFooter() {
  const pathname = usePathname();
  return <>{pathname !== "/" && <section className="site-mantra" aria-label="Our promise"><p>Made for the stories<br />only you can tell.</p></section>}<footer className="site-footer"><div className="site-footer-grid"><div><Link href="/" aria-label="ScriptFX home" onClick={(event) => {
    if (pathname !== "/" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }}><Image src="/brand/ScriptFXLogo.svg" alt="ScriptFX" width={130} height={27} /></Link><p>{site.line}</p></div>{Object.entries(footerLinks).map(([group, links]) => <nav key={group} aria-label={group}><p className="site-eyebrow">{group}</p>{links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>)}</div><div className="site-footer-bottom"><p className="site-origin"><UsFlag />Human designed. Built in the USA. Made to stay human.</p><p>© {new Date().getFullYear()} ScriptFX. A product of {site.operator}.</p></div><div className="site-wordmark" aria-hidden="true"><Image src="/brand/ScriptFXLogo.svg" alt="" width={1320} height={276} /></div></footer></>;
}
