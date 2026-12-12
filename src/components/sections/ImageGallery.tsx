"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { canOptimizeImage } from "@/lib/utils";

interface ImageGalleryProps {
  images: { url: string; caption: string }[];
  /** Used to describe images that have no caption. */
  context: string;
}

const controlClass =
  "rounded-lg border border-white/20 bg-zinc-950/60 p-2 text-white transition-colors hover:bg-zinc-800";

/** Small thumbnails that open a full-size preview. */
export function ImageGallery({ images, context }: ImageGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = openIndex !== null;
  const count = images.length;

  const label = (index: number) =>
    images[index].caption || `${context} image ${index + 1}`;

  const step = (by: number) =>
    setOpenIndex((i) => (i === null ? i : (i + by + count) % count));

  useEffect(() => {
    if (!isOpen) return;
    const opener = openerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      opener?.focus();
    };
  }, [isOpen]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") setOpenIndex(null);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Tab") {
      // Keep keyboard focus inside the preview.
      const buttons = [...(dialogRef.current?.querySelectorAll("button") ?? [])];
      const current = buttons.indexOf(
        document.activeElement as HTMLButtonElement,
      );
      const next =
        (current + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length;
      buttons[next]?.focus();
      e.preventDefault();
    }
  }

  return (
    <>
      <ul className="mt-4 flex flex-wrap gap-3">
        {images.map((image, index) => (
          <li key={`${image.url}-${index}`} className="w-28">
            <button
              type="button"
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpenIndex(index);
              }}
              aria-label={`Preview ${label(index)}`}
              className="relative block h-20 w-28 cursor-zoom-in overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 transition-colors hover:border-zinc-400"
            >
              <Image
                src={image.url}
                alt=""
                fill
                sizes="112px"
                unoptimized={!canOptimizeImage(image.url)}
                className="object-cover"
              />
            </button>
            {image.caption ? (
              <p className="mt-1 truncate text-[11px] text-zinc-500">
                {image.caption}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      {openIndex !== null && images[openIndex]
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={label(openIndex)}
              onKeyDown={handleKeyDown}
              onClick={(e) => {
                // A click on anything but a control or the picture closes it.
                if (!(e.target as Element).closest("button, img")) {
                  setOpenIndex(null);
                }
              }}
              tabIndex={-1}
              className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-zinc-950/85 p-4 backdrop-blur-xs"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close preview"
                className={`absolute top-4 right-4 ${controlClass}`}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* The full image's size is unknown, so next/image is not used. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images[openIndex].url}
                alt={label(openIndex)}
                className="max-h-[78vh] max-w-full rounded-lg bg-white object-contain"
              />

              <div className="flex items-center gap-4 text-sm text-white">
                {count > 1 ? (
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className={controlClass}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
                {images[openIndex].caption ? (
                  <p className="max-w-md text-center">
                    {images[openIndex].caption}
                  </p>
                ) : null}
                {count > 1 ? (
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className={controlClass}
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
