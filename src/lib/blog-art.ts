import type { PageArt } from "@/components/site/page-shell";

const base = "/art/products/renaissance";
const art: Record<string, PageArt> = {
  Writing: { src: `${base}/solutions-old-master/screenwriters.jpg`, alt: "Oil painting of a typewriter on a writing desk.", width: 1024, height: 1024 },
  "Table reads": { src: `${base}/solutions-old-master/creative-teams.jpg`, alt: "Oil painting of a round table set with two scripts and a lamp.", width: 1024, height: 1024 },
  Revision: { src: `${base}/screenplay-editor.jpg`, alt: "Oil painting of an open manuscript with a pen resting on the page.", width: 1024, height: 1024 },
};
/** A post's picture: its own `image` when it has one, else its topic's painting. */
export function blogArt(topic: string, image?: string, title = ""): PageArt { return image ? { src: image, alt: title, width: 1600, height: 1000 } : art[topic] ?? art.Writing; }
