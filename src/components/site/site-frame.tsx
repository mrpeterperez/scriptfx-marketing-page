"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { TopNav } from "@/components/nav/top-nav";
import { SiteFooter } from "./site-footer";
import { LandingSoundProvider } from "@/components/home/landing-sound";
import { PageMotion } from "./page-motion";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const internal = pathname !== "/" && !pathname.startsWith("/preview/landing-");
  // A new page opens at its very top. The browser's own handling stops short under the fixed top bar.
  // Back and forward keep the place the reader left, and so does a reload.
  const arrived = useRef(false);
  const history = useRef(false);
  useEffect(() => {
    const mark = () => { history.current = true; };
    window.addEventListener("popstate", mark);
    return () => window.removeEventListener("popstate", mark);
  }, []);
  useEffect(() => {
    if (!arrived.current) { arrived.current = true; return; }
    if (history.current) { history.current = false; return; }
    if (window.location.hash) return;
    // Once now, and once after the new page's scroll animations have measured themselves and put the old position back.
    const top = () => window.scrollTo({ top: 0, behavior: "instant" });
    top();
    const settle = window.setTimeout(top, 120);
    return () => window.clearTimeout(settle);
  }, [pathname]);
  const content = <>
    <TopNav />
    <div className={`global-page-surface${internal ? " internal-page-surface" : ""}`}>
      <main id="main-content" style={internal ? undefined : { paddingTop: 0 }} className="mx-auto w-full max-w-site px-6 pt-8 sm:pt-12">
        <PageMotion>{children}</PageMotion>
      </main>
      <SiteFooter />
    </div>
  </>;
  return internal ? content : <LandingSoundProvider>{content}</LandingSoundProvider>;
}
