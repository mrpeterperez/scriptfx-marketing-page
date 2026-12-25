"use client";

import { useEffect, useRef, useState } from "react";

type GrainRecipe = {
  filmPlateIntensity: number;
  filmPlate: { stock: string; blend: "soft-light" | "overlay" | "multiply"; contrast: number; size?: number };
};

let request: Promise<GrainRecipe | undefined> | undefined;

export function FilmPlate() {
  const [recipe, setRecipe] = useState<GrainRecipe>();
  const plate = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    let mounted = true;
    request ??= fetch("/api/film-grain")
      .then(async response => {
        if (!response.ok) throw new Error("Film grain is unavailable");
        const templates = await response.json() as Record<string, GrainRecipe>;
        return templates["scriptfx-16mm"];
      })
      .catch(() => { request = undefined; return undefined; });
    void request.then(template => { if (mounted) setRecipe(template); });
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const video = plate.current;
    if (!video) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const surface = video.closest(".intro-reveal, [data-film-reveal]");
    const container = video.parentElement?.parentElement;
    let visible = false;
    const update = () => {
      const footage = container?.querySelector<HTMLVideoElement>(":scope > video");
      const playing = !!footage && !footage.paused && !footage.ended && footage.readyState >= 3;
      if (playing && visible && !reduced.matches && !document.hidden && (!surface || getComputedStyle(surface).visibility !== "hidden")) {
        if (video.paused) void video.play().catch(() => {});
      } else if (!video.paused) video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(video);
    const mutations = new MutationObserver(update);
    if (surface) mutations.observe(surface, { attributes: true, attributeFilter: ["style"] });
    const events = ["playing", "pause", "waiting", "ended", "emptied"];
    const onFootage = (event: Event) => { if (event.target !== video) update(); };
    for (const event of events) container?.addEventListener(event, onFootage, true);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => { for (const event of events) container?.removeEventListener(event, onFootage, true); observer.disconnect(); mutations.disconnect(); video.pause(); document.removeEventListener("visibilitychange", update); reduced.removeEventListener("change", update); };
  }, [recipe]);

  if (!recipe || recipe.filmPlateIntensity <= 0) return null;
  const { stock, blend, contrast, size = 1 } = recipe.filmPlate;
  return <div className="art-plate hero-film-plate" aria-hidden="true"
    style={{ opacity: recipe.filmPlateIntensity, mixBlendMode: blend, overflow: "hidden" }}>
    <video ref={plate} className="size-full object-cover" muted loop playsInline preload="auto" tabIndex={-1}
      src={`/api/film-grain/plates/${stock}.mp4`}
      style={{ transform: size === 1 ? undefined : `scale(${size})`, filter: `contrast(${contrast})` }} />
  </div>;
}
