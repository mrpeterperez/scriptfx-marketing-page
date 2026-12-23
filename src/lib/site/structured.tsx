import { site } from "./config";

/** One JSON-LD block. Search engines and AI assistants read these to understand a page. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

/** The trail from the home page to this one, as [name, path] pairs. */
export function breadcrumbs(trail: [name: string, path: string][]) {
  return { "@type": "BreadcrumbList", itemListElement: [["ScriptFX", "/"] as [string, string], ...trail].map(([name, path], index) => ({ "@type": "ListItem", position: index + 1, name, item: new URL(path, site.url).toString() })) };
}

export function faqPage(questions: { question: string; answer: string }[]) {
  return { "@type": "FAQPage", mainEntity: questions.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) };
}
