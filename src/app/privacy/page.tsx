import { LegalPage, type LegalSection } from "@/components/site/legal-page";
import { pageMetadata } from "@/lib/site/config";
export const metadata = pageMetadata("Privacy Policy", "What ScriptFX collects on this website and in the app, how we use it, who helps us process it, and the choices you have.", "/privacy");
const sections: LegalSection[] = [
  { heading: "Who we are", body: [
    "ScriptFX is screenwriting and production software. It is a product of Perez and Company LLC, which is responsible for the information described on this page.",
    "This policy covers the ScriptFX website, its waitlist and contact forms, and the ScriptFX application.",
  ] },
  { heading: "What we collect", body: [
    "We collect what you give us and what the service needs to run.",
    [
      "Forms on this website: your email address, your name if you give it, the product area you are interested in, your message, the page you sent it from, and any campaign tag in that page’s address. The sales form also asks for your company and team size.",
      "Your account: your email address and the sign-in codes and sessions that keep you signed in.",
      "Your work: the screenplays you write or import, and the voices, table reads, audio, storyboards, pictures, and video you make from them.",
      "Your voice: when you use a feature you speak to, such as Live Directing, the audio from your microphone is processed to carry out what you say.",
      "Billing: your plan, your credit balance, and a record of purchases. Card details are entered with our payment processor and are not stored on ScriptFX servers.",
      "Technical records: basic logs such as request times, errors, and browser type, which we use to keep the service running and secure.",
    ],
  ] },
  { heading: "How we use it", body: [
    [
      "To provide the service: saving your scripts, generating what you ask for, and showing your work on your devices.",
      "To run your account: sign-in, billing, credits, and messages about the service.",
      "To answer you: replies to contact requests and updates you asked for from the waitlist.",
      "To keep ScriptFX safe and working: preventing abuse, finding errors, and measuring performance.",
    ],
    "We do not sell your personal information. We do not use your screenplays, or what you make from them, to train AI models.",
  ] },
  { heading: "Your screenplay and AI", body: [
    "Your screenplay stays yours. When you ask ScriptFX to generate something, such as a table read, a character voice, a picture, a video take, or a writing suggestion, the part of your script needed for that request is sent to the AI model provider that produces it, and the result is saved to your project.",
    "ScriptFX does not send your script to an AI provider unless a feature you use needs it to do what you asked.",
  ] },
  { heading: "Who helps us process it", body: [
    "We use service providers to run ScriptFX. They process information so that we can provide the service to you.",
    [
      "Hosting, database, and file storage providers, which store accounts, scripts, and generated media.",
      "AI model providers for voice, sound, picture, video, and writing features, which receive the text, audio, or media a request needs and handle it under their own terms.",
      "An error-monitoring provider, which receives technical details when something breaks.",
      "A payment processor, which handles card payments and billing records.",
      "An email provider, which delivers sign-in codes and service messages.",
      "An analytics provider on this website, only if you allow analytics.",
    ],
    "We may also disclose information when the law requires it, or to protect the rights and safety of our users and the service.",
  ] },
  { heading: "Cookies and analytics", body: [
    "ScriptFX uses the cookies and local storage needed to keep you signed in and remember your settings.",
    "Analytics on this website is off until you choose Allow analytics. You can turn it off again with the control at the bottom of the page. When it is on, it records page paths and actions such as an access click or an accepted form, without form contents or email addresses. Google Analytics may set cookies when enabled.",
  ] },
  { heading: "How long we keep it", body: [
    "We keep your account and your work for as long as your account is open. Waitlist and contact details are kept until you ask us to remove them or they are no longer needed for the reason you sent them.",
    "When you ask us to delete your account, we delete your scripts and generated media from our active systems. Some records, such as billing history, are kept for as long as the law requires.",
  ] },
  { heading: "Your choices", body: [
    [
      "Ask for a copy of the personal information we hold about you.",
      "Ask us to correct or delete it, or to close your account.",
      "Stop waitlist and product emails at any time.",
      "Turn website analytics on or off.",
    ],
    "Send any of these requests through the contact form and choose Privacy request. We may need to confirm that the request comes from you before we act on it. Depending on where you live, you may have further rights under local law, and we honor those rights.",
  ] },
  { heading: "Security", body: [
    "Connections to ScriptFX are encrypted in transit. Your projects are private until you share them: you choose who to invite, and you can turn on a link that anyone who has it can open. No service can promise perfect security, so tell us right away through the contact form if you believe your account has been accessed without permission.",
  ] },
  { heading: "Children", body: [
    "ScriptFX is not directed to children under 13, and we do not knowingly collect their personal information. If you believe a child has given us information, contact us and we will remove it.",
  ] },
  { heading: "Changes to this policy", body: [
    "When we change this policy we update the date at the top of the page. If a change materially affects how we handle your information, we tell account holders by email or in the app before it takes effect.",
  ] },
];
export default function Page() { return <LegalPage eyebrow="Privacy Policy" title="Your details deserve clarity." description="What we collect, why we collect it, and the choices you have." updated="2026-12-22" updatedLabel="December 22, 2026" sections={sections} />; }
