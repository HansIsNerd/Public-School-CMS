"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Img } from "@/modules/public/data";
import { Photo } from "./photo";

export function GalleryGrid({ images, label }: { images: Img[]; label: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  const go = (step: number) =>
    setIndex((v) => (v === null ? v : (v + step + images.length) % images.length));

  const current = index !== null ? images[index] : null;
  const ctrl =
    "absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-deep hover:bg-white";

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 lg:columns-4 [&>li]:mb-3">
        {images.map((img, i) => (
          <li key={img.id} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="block w-full overflow-hidden rounded-xl"
              aria-label={`Buka foto ${i + 1} dari ${images.length}: ${img.alt ?? label}`}
            >
              <Photo image={img} alt={img.alt ?? label} className="h-auto w-full transition-transform duration-500 hover:scale-105" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        aria-label={`Pratinjau foto ${label}`}
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === ref.current) setIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto w-[min(1100px,94vw)] bg-transparent p-0 text-white backdrop:bg-black/85"
      >
        {current ? (
          <figure className="relative">
            <Photo image={current} alt={current.alt ?? label} className="max-h-[80dvh] w-full !object-contain" />
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {current.alt ?? label} · {(index ?? 0) + 1}/{images.length}
            </figcaption>
            <button type="button" onClick={() => setIndex(null)} aria-label="Tutup" className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-deep hover:bg-white">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {images.length > 1 ? (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Foto sebelumnya" className={`${ctrl} left-2`}>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Foto berikutnya" className={`${ctrl} right-2`}>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </figure>
        ) : null}
      </dialog>
    </>
  );
}