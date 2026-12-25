"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PROJECT_IMAGE_REGISTRY, type ProjectImageId } from "@/data/projectImages";

export type GalleryDirection = "left" | "right";

export function InfiniteProjectGallery({
  imageIds,
  projectName,
  direction,
  interactive = false,
}: {
  imageIds: readonly ProjectImageId[];
  projectName: string;
  direction: GalleryDirection;
  interactive?: boolean;
}) {
  const images = imageIds.map((id) => ({ id, ...PROJECT_IMAGE_REGISTRY[id] }));
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const previousActive = useRef(false);
  const pointerStart = useRef<number | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) {
      if (previousActive.current) openerRef.current?.focus();
      previousActive.current = false;
      return;
    }

    previousActive.current = true;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => index === null ? null : (index - 1 + images.length) % images.length);
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) => index === null ? null : (index + 1) % images.length);
      }
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>(".project-lightbox__dialog");
        const controls = dialog?.querySelectorAll<HTMLElement>("button:not([disabled])");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [images.length, isOpen]);

  if (images.length === 0) return null;

  const openImage = (index: number, opener: HTMLButtonElement | null) => {
    const accessibleOpener = opener?.closest(".infinite-project-gallery")
      ?.querySelectorAll<HTMLButtonElement>(
        '.infinite-project-gallery__sequence:not([aria-hidden="true"]) button',
      )[index];
    openerRef.current = accessibleOpener ?? opener;
    setActiveIndex(index);
  };
  const move = (step: number) => {
    setActiveIndex((index) => index === null ? null : (index + step + images.length) % images.length);
  };
  const activeImage = activeIndex === null ? null : images[activeIndex];

  return (
    <>
      <div className={`infinite-project-gallery infinite-project-gallery--${direction}${isOpen ? " is-paused" : ""}`}>
        <div className="infinite-project-gallery__track" role="group" aria-label={`${projectName} gallery`}>
          {[0, 1].map((copyIndex) => (
            <div
              className="infinite-project-gallery__sequence"
              key={copyIndex}
              aria-hidden={copyIndex === 1 ? "true" : undefined}
            >
              {images.map((image, index) => interactive ? (
                <button
                  key={`${copyIndex}-${image.id}`}
                  type="button"
                  tabIndex={copyIndex === 1 ? -1 : undefined}
                  className="infinite-project-gallery__item infinite-project-gallery__item--button"
                  aria-label={`View ${projectName} gallery photograph ${index + 1} of ${images.length}`}
                  onClick={(event) => openImage(index, event.currentTarget)}
                >
                  <Image src={image.path} alt={copyIndex === 1 ? "" : image.alt} fill sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 28vw" />
                </button>
              ) : (
                <div className="infinite-project-gallery__item" key={`${copyIndex}-${image.id}`}>
                  <Image src={image.path} alt={copyIndex === 1 ? "" : image.alt} fill sizes="(max-width: 640px) 72vw, (max-width: 1024px) 42vw, 28vw" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {activeImage && activeIndex !== null ? (
        <div
          className="project-lightbox"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="project-lightbox__dialog" role="dialog" aria-modal="true" aria-labelledby="project-lightbox-title">
            <div className="project-lightbox__toolbar">
              <p id="project-lightbox-title" className="project-lightbox__position">{activeIndex + 1} / {images.length}</p>
              <button ref={closeRef} type="button" className="project-lightbox__close" onClick={() => setActiveIndex(null)} aria-label="Close image viewer">Close</button>
            </div>
            <div
              className="project-lightbox__stage"
              onPointerDown={(event) => {
                if (event.pointerType === "touch") pointerStart.current = event.clientX;
              }}
              onPointerUp={(event) => {
                if (event.pointerType !== "touch" || pointerStart.current === null) return;
                const difference = event.clientX - pointerStart.current;
                pointerStart.current = null;
                if (Math.abs(difference) > 42) move(difference > 0 ? -1 : 1);
              }}
              onPointerCancel={() => { pointerStart.current = null; }}
            >
              <button type="button" className="project-lightbox__control project-lightbox__control--previous" onClick={() => move(-1)} aria-label="Previous photograph">‹</button>
              <div className="project-lightbox__image" key={activeImage.id}>
                <Image src={activeImage.path} alt={activeImage.alt} fill sizes="94vw" priority />
              </div>
              <button type="button" className="project-lightbox__control project-lightbox__control--next" onClick={() => move(1)} aria-label="Next photograph">›</button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
