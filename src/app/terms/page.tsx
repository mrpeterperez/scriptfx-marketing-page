import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { pageMetadata } from "@/lib/site/config";
export const metadata = pageMetadata("Terms of Use", "The terms for using the ScriptFX website and application: your account, your content, plans and credits, and acceptable use.", "/terms");
const sections: LegalSection[] = [
  { heading: "The agreement", body: [
    "These terms apply to the ScriptFX website and application. ScriptFX is a product of Perez and Company LLC. By creating an account or using ScriptFX, you agree to these terms and to our Privacy Policy.",
    "If you use ScriptFX for a company or a team, you agree on its behalf and confirm that you are allowed to. Organizations that need a separate written agreement can ask for one through Contact Sales, and that agreement takes priority where the two differ.",
  ] },
  { heading: "Your account", body: [
    "You sign in with your email address. Keep access to that inbox secure, give accurate information, and tell us if you believe someone else has used your account. You are responsible for what happens in your account. You must be at least 13 years old, and old enough to enter a contract where you live.",
  ] },
  { heading: "Your content stays yours", body: [
    "You own the screenplays you write or import. You give ScriptFX permission to store, process, and display your content only as needed to run the service for you: saving your drafts, generating what you ask for, and showing your work to the people you share it with.",
    "We do not use your screenplays, or what you make from them, to train AI models. You are responsible for having the rights to anything you upload, including scripts, images, and voices.",
  ] },
  { heading: "What ScriptFX generates", body: [
    "ScriptFX uses AI models to produce voices, sound, pictures, video, and writing suggestions from your direction. Generated results vary from take to take and can contain mistakes. Review them before you rely on or publish them.",
    "As between you and ScriptFX, what you generate from your own screenplay is yours to use, subject to your plan. Plans that include commercial use say so on the pricing page, and video made on the free plan may carry a ScriptFX watermark. The law on ownership of AI-generated material differs by country, and ScriptFX does not promise that a generated result can be protected by copyright.",
  ] },
  { heading: "Acceptable use", body: [
    "Do not use ScriptFX to:",
    [
      "Break the law or infringe someone else’s rights.",
      "Copy or imitate a real person’s voice or likeness without that person’s permission.",
      "Create sexual content involving minors, or content meant to harass, defraud, or deceive people.",
      "Attack, overload, scrape, or reverse engineer the service, or get around its limits or safety systems.",
      "Resell or share access to your account outside the seats your plan includes.",
    ],
    "We may remove content or suspend an account that breaks these rules.",
  ] },
  { heading: "Plans, credits, and payment", body: [
    "Writing in ScriptFX is free. Paid plans and credit packs are billed in advance through our payment processor at the prices shown when you buy. Generation uses credits, and the price in credits is shown before you confirm.",
    "Subscriptions renew until you cancel. You can cancel at any time, and your plan stays active until the end of the period you paid for. Except where the law requires otherwise, payments are not refunded. Credits returned for a failed generation go back to your balance.",
    "We may change prices or what a plan includes. Changes apply from your next billing period, and we tell subscribers before they take effect.",
  ] },
  { heading: "Waitlist and availability", body: [
    "Joining the waitlist does not guarantee access, a launch date, or a price. We work to keep ScriptFX available but do not promise that it will be uninterrupted or free of errors. Features can change as the product develops. Keep your own copies of work that matters to you; you can export your screenplay at any time.",
  ] },
  { heading: "Our rights", body: [
    "ScriptFX, its software, design, and brand belong to Perez and Company LLC and its licensors. These terms give you the right to use the service, not ownership of it. Feedback you send us may be used to improve ScriptFX without obligation to you.",
  ] },
  { heading: "Ending your use", body: [
    "You can stop using ScriptFX and ask us to delete your account at any time. We may suspend or close an account that breaks these terms or puts the service or other people at risk. Where we reasonably can, we give notice and time to export your work first.",
  ] },
  { heading: "Changes to these terms", body: [
    "When we change these terms we update the date at the top of the page. If a change is material, we tell account holders by email or in the app before it takes effect. Continuing to use ScriptFX after that date means you accept the updated terms.",
  ] },
];
export default function Page() { return <LegalPage eyebrow="Terms of Use" title="A few ground rules." description="The terms for using the ScriptFX website and application." updated="2026-12-22" updatedLabel="December 22, 2026" sections={sections} />; }
