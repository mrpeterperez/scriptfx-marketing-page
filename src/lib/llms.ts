/*
  Builds /llms.txt and /llms-full.txt: what AI assistants read about ScriptFX.
  Everything comes from the same data as the pages (catalog, pricing, blog),
  so a new product, plan, or post shows up here with no extra edit.
*/
import { site } from "@/lib/site/config";
import { products, solutions, type Offering } from "@/lib/site/catalog";
import { pricingPlans } from "@/lib/site/pricing";
import { getAllPosts, getPostBySlug } from "@/lib/blog";

const url = (path: string) => new URL(path, site.url).toString();

function summary() {
  return `# ${site.name}

> ${site.name} is screenwriting and production software. Write a screenplay in industry-standard format, hear it performed by character voices, turn it into a spatial audio drama, and film scenes as AI video, all from the same script. ${site.line}

${site.name} is a product of ${site.operator}. Writing is free. Generation (table reads, audio drama, video) runs on credits included with each plan. The writer owns the screenplay, and ${site.name} does not train AI models on it.

`;
}

function offeringLine(base: string) {
  return (item: Offering) => `- [${item.title}](${url(`${base}/${item.slug}`)}): ${item.description} ${item.intro}`;
}

function offeringBlock(base: string) {
  return (item: Offering) => `### [${item.title}](${url(`${base}/${item.slug}`)})
${item.headline} ${item.intro}

How it works:
${item.steps.map((step, index) => `${index + 1}. ${step.title} ${step.text}`).join("\n")}

${item.questions.map(({ question, answer }) => `- Q: ${question}\n  A: ${answer}`).join("\n")}`;
}

function pricing() {
  const plan = (item: (typeof pricingPlans)[number]) => `- ${item.name}: ${item.price === 0 ? "free" : `${item.interval === "year" ? "from " : ""}$${item.price.toLocaleString("en-US")} a ${item.interval}`}${item.credits ? `, ${item.credits.toLocaleString("en-US")} credits a month` : ""}${item.commercial ? ", commercial use" : ""}${item.items.length ? `. ${item.items.join("; ")}` : ""}.`;
  const group = (audience: string) => pricingPlans.filter(item => item.audience === audience).map(plan).join("\n");
  return `## Pricing

Full details: ${url("/pricing")}

Individuals:
${group("individuals")}

Students:
${group("students")}

Teams:
${group("teams")}

`;
}

function keyPages() {
  const pages: [string, string, string][] = [
    ["Pricing", "/pricing", "Every plan, what a credit makes, and credit packs."],
    ["Enterprise", "/enterprise", "ScriptFX for studios and creative teams."],
    ["Contact Sales", "/contact-sales", "Talk to ScriptFX about a team or studio plan."],
    ["Writing guides", "/resources/guides", "Building a scene, preparing a table read, revising dialogue."],
    ["FAQ", "/faq", "Common questions about access, table reads, and cost."],
    ["About", "/about", "Why ScriptFX exists."],
    ["Privacy Policy", "/privacy", "What ScriptFX collects and how it is used."],
    ["Terms of Use", "/terms", "The terms for the website and application."],
  ];
  return `## Key Pages\n\n${pages.map(([title, path, text]) => `- [${title}](${url(path)}): ${text}`).join("\n")}\n\n`;
}

function blogIndex() {
  const posts = getAllPosts();
  return posts.length ? `## Blog\n\n${posts.map(post => `- [${post.title}](${url(`/blog/${post.slug}`)}): ${post.description}`).join("\n")}\n` : "";
}

/** The short file: one line per page. */
export function llmsText() {
  return `${summary()}## Products\n\n${products.map(offeringLine("/products")).join("\n")}\n\n## Solutions\n\n${solutions.map(offeringLine("/solutions")).join("\n")}\n\n${pricing()}${keyPages()}${blogIndex()}`;
}

/** The long file: every product and solution in full, plus each article's text. */
export function llmsFullText() {
  const articles = getAllPosts().flatMap(meta => { const post = getPostBySlug(meta.slug); return post ? [`### [${meta.title}](${url(`/blog/${meta.slug}`)})\n${meta.description}\n\n${post.content.trim()}`] : []; });
  return `${summary()}## Products\n\n${products.map(offeringBlock("/products")).join("\n\n")}\n\n## Solutions\n\n${solutions.map(offeringBlock("/solutions")).join("\n\n")}\n\n${pricing()}${keyPages()}${articles.length ? `## Articles\n\n${articles.join("\n\n")}\n` : ""}`;
}

export function textResponse(body: string) {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
