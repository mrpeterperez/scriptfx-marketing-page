import Link from "next/link";
import { site } from "@/lib/site/config";
import { PageShell } from "./page-shell";

export type LegalSection = { heading: string; body: (string | string[])[] };

/** Privacy and Terms share one layout: a dated notice, numbered sections, and the operator line. */
export function LegalPage({ eyebrow, title, description, updated, updatedLabel, sections }: {
  eyebrow: string; title: string; description: string; updated: string; updatedLabel: string; sections: LegalSection[];
}) {
  return <PageShell eyebrow={eyebrow} title={title} description={description}><div className="site-copy legal-copy">
    <p className="legal-updated">Last updated <time dateTime={updated}>{updatedLabel}</time></p>
    {sections.map(({ heading, body }, index) => <section key={heading}><h2>{index + 1}. {heading}</h2>{body.map((item, i) => Array.isArray(item) ? <ul key={i}>{item.map(line => <li key={line}>{line}</li>)}</ul> : <p key={i}>{item}</p>)}</section>)}
    <p className="legal-operator">ScriptFX is a product of {site.operator}. Questions about this page go through our <Link href="/contact">contact form</Link>.</p>
  </div></PageShell>;
}
