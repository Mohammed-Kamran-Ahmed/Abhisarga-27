"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import type { ArchivePhoto } from "@/lib/schemas/community";

/*
  PhotoBoard: photos pinned to a board, with a full-screen lightbox.
  The lightbox is a native <dialog>: the browser handles the focus trap,
  Escape, and returning focus to the photo you opened.
  Keyboard: Left and Right arrows. Touch: swipe left or right.
*/

const tilt = ["-rotate-1", "rotate-1", "rotate-0"];

export function PhotoBoard({ photos }: { photos: ArchivePhoto[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const count = photos.length;
  const current = index === null ? null : photos[index];

  function open(i: number) {
    setIndex(i);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function go(delta: number) {
    setIndex((prev) => (prev === null ? prev : (prev + delta + count) % count));
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  }

  function onTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0].clientX;
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
  }

  return (
    <>
      <ul className="grid gap-8 rounded-sm bg-brown/10 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, i) => (
          <li
            key={photo.id}
            className={cx(
              "relative bg-paper-light p-3 pb-4 shadow-[0_2px_0_var(--color-brown)] hover-lift",
              tilt[i % tilt.length],
            )}
          >
            <span
              aria-hidden="true"
              className="absolute -top-2 left-1/2 z-10 size-4 -translate-x-1/2 rounded-full bg-crimson shadow"
            />
            <button
              type="button"
              onClick={() => open(i)}
              className="img-zoom relative block aspect-[4/3] w-full"
            >
              <Image
                src={photo.image.src}
                alt={photo.image.alt}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover"
              />
            </button>
            {photo.caption ? (
              <p className="mt-2 text-sm">{photo.caption}</p>
            ) : null}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onKeyDown={onKeyDown}
        onClose={() => setIndex(null)}
        className="surface-theatre fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none p-4"
      >
        {current ? (
          <div
            className="flex h-full flex-col gap-4"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="flex items-center justify-between gap-4">
              <p aria-live="polite" className="font-ticket text-sm">
                Photo {(index ?? 0) + 1} of {count}
              </p>
              <Button variant="gold" onClick={close}>
                Close
              </Button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center">
              <Image
                key={current.id}
                src={current.image.src}
                alt={current.image.alt}
                width={current.image.width}
                height={current.image.height}
                sizes="100vw"
                className="h-auto max-h-[65dvh] w-auto max-w-full object-contain"
              />
            </div>

            {current.caption ? (
              <p className="text-center">{current.caption}</p>
            ) : null}

            <div className="flex justify-center gap-4">
              <Button variant="gold" onClick={() => go(-1)}>
                Previous photo
              </Button>
              <Button variant="gold" onClick={() => go(1)}>
                Next photo
              </Button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
