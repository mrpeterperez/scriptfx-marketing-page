import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
export default function NotFound() { return <PageShell eyebrow="404 / A missing scene" title="This page isn’t in the script." description="The link may have changed, or the page may not exist." art={{ src: "/art/cinema/closed-curtain-theater.jpg", alt: "Oil painting of an empty theater with the curtain closed.", width: 1672, height: 941 }}><Link className="site-button" href="/">Back to ScriptFX</Link></PageShell>; }
