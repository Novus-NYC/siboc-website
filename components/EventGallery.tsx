"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import SiteImage from "@/components/SiteImage";
import { EMPOWERMENT_PHOTOS as photos } from "@/lib/siteData";

export default function EventGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [current, setCurrent] = useState(0);
  const shift = (by: number) => setCurrent((index) => (index + by + photos.length) % photos.length);

  return (
    <>
      <div className="photo-gallery">
        {photos.map((photo, index) => (
          <button key={photo.src} aria-label={`Enlarge ${photo.alt}`} onClick={() => {
            setCurrent(index);
            dialog.current?.showModal();
            closeButton.current?.focus();
          }}>
            <SiteImage src={photo.src} alt={photo.alt} sizes="(max-width: 760px) 45vw, 25vw" />
            <Expand aria-hidden size={20} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="gallery-dialog dark" aria-label="Empowerment Breakfast photos"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") shift(1);
          if (event.key === "ArrowLeft") shift(-1);
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <SiteImage src={photos[current].src} alt={photos[current].alt} sizes="95vw" />
        <div>
          <button aria-label="Previous photo" onClick={() => shift(-1)} className="glass-control"><ArrowLeft /></button>
          <span aria-live="polite">{current + 1} / {photos.length}</span>
          <button aria-label="Next photo" onClick={() => shift(1)} className="glass-control"><ArrowRight /></button>
          <button ref={closeButton} aria-label="Close gallery" onClick={() => dialog.current?.close()} className="glass-control"><X /></button>
        </div>
      </dialog>
    </>
  );
}
