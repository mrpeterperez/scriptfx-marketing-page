import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SceneStudy } from "@/components/site/catalog-page";
import { pageMetadata } from "@/lib/site/config";
import { JsonLd, breadcrumbs } from "@/lib/site/structured";
export const metadata = pageMetadata("Enterprise", "ScriptFX for studios and creative teams: team plans with shared credits, custom security and onboarding, and dedicated support.", "/enterprise");
const answers = [
  { title: "Your scripts stay yours.", text: "Your team owns every screenplay and everything made from it. ScriptFX does not train AI models on your scripts." },
  { title: "Private until you share.", text: "A script is open to you alone until you share it. You choose who can view, comment, or edit, by invitation or by a link you control." },
  { title: "The price before you spend.", text: "Every table read, audio scene, and video take shows what it costs in credits before you confirm it." },
  { title: "Take your work with you.", text: "Export your screenplays in Final Draft format at any time. Nothing you write is locked in." },
];
const plans = [
  { name: "Studio Team", price: "$299 a month", text: "10 seats sharing credits and minutes, shared projects, roles and approvals. Extra seats are $25 a month each." },
  { name: "Enterprise", price: "From $25,000 a year", text: "25 seats, custom security and onboarding, and dedicated support, on an agreement written with your team." },
];
export default function Page() { return <div className="catalog-page"><JsonLd data={breadcrumbs([["Enterprise", "/enterprise"]])} /><header className="catalog-detail-hero"><div><p className="catalog-kicker">ScriptFX for studios and teams</p><h1>One script.<br />The whole production.</h1><p>Writing, table reads, audio drama, and video in one place your whole team can work in, with the controls a studio needs.</p><Button asChild><Link href="/contact-sales">Contact Sales</Link></Button></div><SceneStudy kind="script" /></header><section className="catalog-section"><div className="catalog-section-heading"><p className="catalog-kicker">What your team can count on</p><h2>Built for work that is not public yet.</h2></div><div className="catalog-steps">{answers.map((item, i) => <article key={item.title}><span>0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></section><section className="catalog-section"><div className="catalog-section-heading"><p className="catalog-kicker">Team plans</p><h2>Start with ten seats, or write your own agreement.</h2></div><div className="catalog-steps">{plans.map(plan => <article key={plan.name}><span>{plan.price}</span><h3>{plan.name}</h3><p>{plan.text}</p></article>)}</div></section><section className="enterprise-note"><p className="catalog-kicker">Security and procurement</p><h2>Bring your requirements.</h2><p>Tell us what your security review, legal team, and procurement process need: sign-in, data handling, invoicing, and service levels. We answer in writing and put what we agree into your contract.</p><Button asChild><Link href="/contact-sales">Tell us about your team</Link></Button></section></div>; }
