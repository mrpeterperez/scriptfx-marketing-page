import Link from "next/link";
import { PricingPlans } from "@/components/site/pricing-plans";
import { PricingModelTable } from "@/components/site/pricing-model-table";
import { ProductIcon, scriptfxProducts } from "@/components/site/product-icon";
import { pageMetadata, site } from "@/lib/site/config";
import { pricingPlans } from "@/lib/site/pricing";
import { JsonLd, breadcrumbs } from "@/lib/site/structured";

export const metadata = pageMetadata("Pricing", "Write free, then make AI video, table reads, and audio dramas from your screenplay. One credit balance, plans from $20.", "/pricing");

export default function PricingPage() {
  return <section className="editorial-page pricing-page">
    <JsonLd data={{ "@graph": [breadcrumbs([["Pricing", "/pricing"]]), { "@type": "Product", name: site.name, description: site.description, brand: { "@type": "Brand", name: site.name }, offers: pricingPlans.map(plan => ({ "@type": "Offer", name: plan.name, price: plan.price, priceCurrency: "USD", url: `${site.url}/pricing`, priceSpecification: { "@type": "UnitPriceSpecification", price: plan.price, priceCurrency: "USD", unitCode: plan.interval === "year" ? "ANN" : "MON" } })) }] }} />
    <header className="pricing-head">
      <div><p className="site-eyebrow">Plans & pricing</p><h1>Plans for<br />every stage.</h1></div>
      <div>
        <p>Write it. Hear it. Shoot it. One plan for the screenplay, the sound, and the shots.</p>
        <dl className="pricing-facts">
          <div><dt>Billed</dt><dd>monthly · or yearly, 12 months for 11</dd></div>
          <div><dt>Free</dt><dd>Writer, forever</dd></div>
          <div><dt>Credits</dt><dd>cost shown before you generate</dd></div>
        </dl>
      </div>
    </header>
    <ul aria-label="What you can make" className="mb-10 hidden flex-wrap justify-center gap-x-4 gap-y-3 sm:flex">{scriptfxProducts.map(product => <li key={product.id} className="flex items-center gap-2"><ProductIcon product={product.id} size="small" /><span className="text-sm font-medium">{product.name}</span></li>)}</ul>
    <PricingPlans />
    <PricingModelTable />
    <section className="my-12 rounded-3xl bg-container p-6 sm:p-8" aria-labelledby="credits-heading"><div className="grid gap-6 sm:grid-cols-2"><div><p className="site-eyebrow">One shared balance</p><h2 id="credits-heading" className="text-[clamp(28px,2.8vw,40px)] leading-[1.1] tracking-tight">Credits are your creation budget.</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Every plan makes video, voices, sound effects, music, and audio dramas. Buy more credits on any plan to keep creating.</p></div><ol className="space-y-4 text-sm leading-6"><li><strong>1. Choose what to create.</strong><p className="text-muted-foreground">A table read, an immersive scene, a video shot, or an AI edit.</p></li><li><strong>2. See the cost first.</strong><p className="text-muted-foreground">The model and settings determine how many credits it uses.</p></li><li><strong>3. Generate. Keep. Replay.</strong><p className="text-muted-foreground">Only new generated work spends credits. Replaying saved takes doesn’t.</p></li></ol></div></section>
    <section className="pricing-faq"><h2>Simple answers</h2><div className="faq-list">
      <details><summary>What does one credit mean?</summary><p>Credits pay for everything you generate: directed scenes, audience reactions, table reads, voices, sound design, audio dramas, and video. Live Directing is billed separately, in minutes. A table-read page on Standard voices is about 0.6 credits, so even Writer’s 30 credits read about 50 pages. Each model costs a different number of credits, and you see the cost before you generate.</p></details>
      <details><summary>What are directed scenes and audience reactions?</summary><p>A directed scene is a draft you ask for. Say what happens and who’s in it, out loud with Live Directing or by typing, and it’s written into your screenplay in proper format for you to rewrite, keep, or toss. Bigger asks cost more credits. An audience reaction is an AI audience reading your pages and showing, beat by beat, where they laugh, lean in, or check out. Both use our most capable models and cost credits, and every button shows the exact cost before you press it.</p></details>
      <details><summary>What is Live Directing?</summary><p>You’re the director; the AI is your crew. Talk to it out loud and it makes the change anywhere in your project: rewrite a scene, bring a character in, add rain, swap the score, or recut a shot. It makes only the changes you ask for, shows you each one, and you decide what stays. Every plan includes Live Directing minutes each month, and you can buy more. Anything it generates uses credits, with the cost shown first.</p></details>
      <details><summary>What’s the difference between a table read and an audio drama?</summary><p>A table read performs your screenplay as written, with a narrator for the action. An audio drama adapts it for the ear: no narrator, the action becomes sound and performance. Turn on Sound design to add music and sound effects to either. Turn on Immersive, on Director and up, to hear either in 3D sound around you. We show the cost of the new generated assets and any paid cloud rendering before you create the scene. Reusing saved assets doesn’t charge you for generating them again.</p></details>
      <details><summary>What happens when I change one line?</summary><p>Editing the screenplay is included. Generate a new voice performance and pay for the characters in that new take. The rest of your saved audio stays in place.</p></details>
      <details><summary>How many videos can I generate?</summary><p>Video uses the same credits as everything else. Plan cards count shots of Seedance 2.0, 5 seconds at 720p; Veo, Kling, and other models use more or fewer credits depending on length and resolution. We show the credit cost before each generation, so you can choose a model that fits your budget.</p></details>
      <details><summary>What uses credits in post-production?</summary><p>New AI edits, footage transformations, voice processing, and other AI finishing jobs use credits. Manual cuts, arranging saved takes, and replaying your work don’t.</p></details>
      <details><summary>Can I add more credits?</summary><p>Yes, on any plan, and bigger plans pay less. 150 extra credits cost $10 on Writer, $9 on Indie, $8 on Director, and $7 on Production. Extra Live Directing minutes cost $0.25, $0.22, $0.20, and $0.18 a minute. Bought credits and minutes never expire. Use them across the products your plan includes. Top-ups add usage.</p></details>
      <details><summary>What do students get?</summary><p>Verified students and educators get Student Writer free, with twice Writer’s credits, and Student Indie and Student Director for $12 and $24 a month, with video. Eligibility is checked once a year.</p></details>
      <details><summary>Are publishing and playback included?</summary><p>Publishing tools are included in production plans, with media storage and streaming limits. New AI posters and trailers use credits. Saved playback doesn’t create another AI generation charge.</p></details>
      <details><summary>How does yearly billing work?</summary><p>Yearly plans include 12 months for the price of 11, paid upfront. Cards show the monthly equivalent and the yearly total. Credits still refresh monthly. Enterprise uses a separate annual studio agreement.</p></details>
      <details><summary>Can I subscribe now?</summary><p>These are our planned launch prices. Joining the waitlist registers your interest and doesn’t start a paid subscription.</p></details>
    </div></section>
    <div className="mx-auto mt-12 max-w-2xl text-sm leading-6 text-muted-foreground">
      <details><summary className="cursor-pointer py-3">Just writing? Explore Free.</summary><p className="mt-2">Writer is free forever: unlimited screenplays, every writing tool, 30 credits a month (about 50 table-read pages), and 5 minutes of Live Directing. <Link className="underline underline-offset-4" href="/get-access">Join the waitlist</Link>.</p></details>
      <details><summary className="cursor-pointer py-3">Writing for class? Explore education access.</summary><p className="mt-2">Verified students and educators get Student Writer free and student prices on Indie and Director, with an annual eligibility check. <Link className="underline underline-offset-4" href="/get-access">Get education updates</Link>.</p></details>
    </div>
    {/* Room for the plan button pinned to the bottom on phones. */}
    <div aria-hidden="true" className="h-32 sm:hidden" />
  </section>;
}
