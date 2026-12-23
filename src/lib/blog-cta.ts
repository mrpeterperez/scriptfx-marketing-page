/** What a post asks its reader to do next, chosen by the post's topic. */
export type BlogCta = { eyebrow: string; headline: string; text: string; features: string[]; href: string };

const cta: Record<string, BlogCta> = {
  Writing: { eyebrow: "Screenwriting software", headline: "Write the scene. Then hear it.", text: "ScriptFX formats your screenplay as you type and reads it back in your characters' voices.", features: ["Screenplay formatting as you type", "Export in Final Draft format", "A table read from any page"], href: "/products/screenplay-editor" },
  "Table reads": { eyebrow: "Table reads", headline: "Hear your screenplay read aloud.", text: "Give each character a voice and listen to one scene or the whole script.", features: ["A voice for every character", "One scene or the full script", "Direct the delivery, line by line"], href: "/products/table-reads" },
  Revision: { eyebrow: "Character voices", headline: "Revise by ear.", text: "Hear the scene, change a line, and hear it again.", features: ["A voice for every character", "A table read from any draft", "Rewrite a line and listen again"], href: "/products/character-voices" },
};
export function blogCta(topic: string): BlogCta { return cta[topic] ?? cta.Writing; }
