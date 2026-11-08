"use client";

import { useEffect, useRef, useState } from "react";
import { FilmPlate } from "@/components/effects/film-plate";
import { useLandingSound } from "./landing-sound";

const beds = [
  { src: "/audio/examples/drama/read-rain.mp3", volume: .4 },
  { src: "/audio/examples/diner/diner.mp3", volume: .25 },
  { src: "/audio/examples/diner/music.mp3", volume: .18 },
];

export function ExperienceScene() {
  const scene = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const sound = useLandingSound()?.sound ?? false;
  useEffect(() => {
    const element = scene.current!;
    element.querySelectorAll("audio").forEach(audio => { audio.volume = 0; });
    const update = () => {
      const box = element.getBoundingClientRect();
      const next = element.closest("section")?.nextElementSibling;
      const nextTop = next?.getBoundingClientRect().top ?? Infinity;
      setVisible(!document.hidden && box.top < innerHeight && box.bottom > 64 && nextTop > innerHeight * .35);
    };
    const observer = new IntersectionObserver(update);
    observer.observe(element);
    window.addEventListener("scroll", update, { passive: true });
    document.addEventListener("visibilitychange", update);
    update();
    return () => { observer.disconnect(); window.removeEventListener("scroll", update); document.removeEventListener("visibilitychange", update); };
  }, []);
  useEffect(() => {
    const clip = video.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { if (visible && !reduced.matches) void clip.play().catch(() => {}); else clip.pause(); };
    update();
    reduced.addEventListener("change", update);
    return () => { clip.pause(); reduced.removeEventListener("change", update); };
  }, [visible]);
  useEffect(() => {
    const clips = Array.from(scene.current!.querySelectorAll("audio"));
    const starts = clips.map(clip => clip.volume);
    const targets = beds.map(bed => visible && sound ? bed.volume : 0);
    clips.forEach((clip, index) => { if (targets[index]) void clip.play().catch(() => {}); });
    let request = 0;
    const started = performance.now();
    const fade = (now: number) => {
      const progress = Math.max(0, Math.min(1, (now - started) / 400));
      clips.forEach((clip, index) => {
        clip.volume = Math.max(0, Math.min(1, starts[index] + (targets[index] - starts[index]) * progress));
        if (progress === 1 && !targets[index]) clip.pause();
      });
      if (progress < 1) request = requestAnimationFrame(fade);
    };
    request = requestAnimationFrame(fade);
    return () => cancelAnimationFrame(request);
  }, [visible, sound]);
  return <div ref={scene} className="landing-experience-scene" data-film-reveal aria-hidden="true">
    <video ref={video} className="landing-experience-video" src="/video/experience-diner-rain.mp4" poster="/video/experience-diner-rain-poster.jpg" muted loop playsInline preload="none" tabIndex={-1} />
    <FilmPlate />
    {beds.map(bed => <audio key={bed.src} src={bed.src} loop preload="none" />)}
  </div>;
}
