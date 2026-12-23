export const footerLinks = {
  Products: [{ label: "All products", href: "/products" }, { label: "Screenwriting software", href: "/products/screenplay-editor" }, { label: "Table reads", href: "/products/table-reads" }, { label: "Character voices", href: "/products/character-voices" }, { label: "Spatial Audio Drama", href: "/products/audio-drama" }, { label: "Cinematic video", href: "/products/video" }, { label: "Storyboards", href: "/products/storyboards" }, { label: "Pricing", href: "/pricing" }],
  Resources: [{ label: "All resources", href: "/resources" }, { label: "Solutions", href: "/solutions" }, { label: "Guides", href: "/resources/guides" }, { label: "Blog", href: "/blog" }, { label: "Templates", href: "/templates" }, { label: "FAQ", href: "/faq" }, { label: "Design Kit", href: "/design-kit" }],
  Company: [{ label: "About", href: "/about" }, { label: "Enterprise", href: "/enterprise" }, { label: "Contact Sales", href: "/contact-sales" }, { label: "Contact", href: "/contact" }, { label: "Get access", href: "/get-access" }, { label: "Privacy", href: "/privacy" }, { label: "Terms", href: "/terms" }],
} as const;
export type FooterLinkCategory = keyof typeof footerLinks;
export type FooterLink = (typeof footerLinks)[FooterLinkCategory][number];
