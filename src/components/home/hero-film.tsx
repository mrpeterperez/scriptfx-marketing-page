"use client";

import * as React from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { site } from "@/lib/site/config";

/**
 * The film that explains ScriptFX. Put the file in public/video and set `src`.
 * While `src` is empty the player opens on the poster alone.
 */
const film = {
  src: "",
  poster: "/art/products/renaissance/modern-set.jpg",
  kicker: "The film",
  title: "See how ScriptFX works",
};

/** A small tile in the hero that opens the film in a full player. */
export function HeroFilm({ onOpen, onClose }: { onOpen?: () => void; onClose?: () => void }) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);
  const playerRef = React.useRef<HTMLVideoElement>(null);
  const open = () => {
    onOpen?.();
    dialogRef.current?.showModal();
    void playerRef.current?.play().catch(() => {});
  };
  return (
    <>
      <button type="button" className="hero-film-tile" onClick={open} aria-haspopup="dialog">
        <span className="hero-film-thumb">
          <Image src={film.poster} alt="" fill sizes="240px" />
          <span className="hero-film-play"><Play size={16} fill="currentColor" aria-hidden="true" /></span>
        </span>
        <span className="hero-film-copy"><small>{film.kicker}</small><strong>{film.title}</strong></span>
      </button>
      <dialog
        ref={dialogRef}
        className="hero-film-dialog"
        aria-label={film.title}
        onClose={() => { playerRef.current?.pause(); onClose?.(); }}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        <div className="hero-film-frame">
          {film.src
            ? <video ref={playerRef} src={film.src} poster={film.poster} controls playsInline preload="none" />
            : <><Image src={film.poster} alt="" fill sizes="(max-width: 1168px) 100vw, 1120px" /><p>{site.name}. {site.line}</p></>}
          <button type="button" className="hero-film-close" onClick={() => dialogRef.current?.close()} aria-label="Close film"><X size={20} aria-hidden="true" /></button>
        </div>
      </dialog>
    </>
  );
}
