"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const DISMISSED = "scriptfx-blog-bar-dismissed";

/** A small bar that rises once a reader is well into a post. Closing it keeps it away for the rest of the visit. */
export function BlogStickyBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem(DISMISSED)) return;
    const update = () => setVisible(window.scrollY > 900 && window.scrollY + window.innerHeight < document.documentElement.scrollHeight - 900);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const shown = visible && !dismissed;
  return <aside className="blog-bar" data-visible={shown} aria-hidden={!shown} aria-label="Get access">
    <p>Write it. Hear it. Shoot it.</p>
    <Link href="/get-access" tabIndex={shown ? 0 : -1}>Get access</Link>
    <button type="button" tabIndex={shown ? 0 : -1} aria-label="Close" onClick={() => { sessionStorage.setItem(DISMISSED, "1"); setDismissed(true); }}><X size={16} aria-hidden="true" /></button>
  </aside>;
}
