"use client";

import { Children, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { useLanguage } from "./language";

const photoInterval = 4000;
const swipeThreshold = 32;
type Direction = 1 | -1;
type PhotoStack = {
  active: number;
  direction: Direction;
  outgoing: { index: number; offset: number } | null;
};

export function ProfilePhotoFrame({ children }: { children: ReactNode }) {
  const photos = Children.toArray(children);
  const count = photos.length;
  const [stack, setStack] = useState<PhotoStack>({ active: 0, direction: 1, outgoing: null });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [playback, setPlayback] = useState<boolean>();
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const gesture = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const dragging = dragOffset !== null;
  const playing = playback ?? !reducedMotion;
  const { active, direction, outgoing } = stack;
  const stackDirection = dragOffset ? (dragOffset < 0 ? 1 : -1) : direction;
  const { t } = useLanguage();

  useEffect(() => {
    if (count < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setReducedMotion(motion.matches);
      if (motion.matches) setStack(current => ({ ...current, outgoing: null }));
    };
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => motion.removeEventListener("change", syncMotion);
  }, [count]);

  useEffect(() => {
    if (count < 2 || !playing || dragging) return;
    const timer = window.setTimeout(() => {
      setStack(current => ({ active: (current.active + 1) % count, direction: 1, outgoing: null }));
    }, photoInterval);
    return () => window.clearTimeout(timer);
  }, [active, count, dragging, playing]);

  function movePhoto(direction: Direction) {
    setStack(current => ({
      active: (current.active + direction + count) % count,
      direction,
      outgoing: reducedMotion ? null : { index: current.active, offset: dragOffset ?? 0 },
    }));
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (count < 2 || !event.isPrimary || event.button !== 0 || gesture.current) return;
    if (event.target instanceof Element && event.target.closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    if (outgoing) setStack(current => ({ ...current, outgoing: null }));
    setDragOffset(0);
  }

  function trackDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.pointerId !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    setDragOffset(Math.abs(x) > Math.abs(y) ? Math.max(-72, Math.min(72, x)) : 0);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.pointerId !== event.pointerId) return;
    gesture.current = null;
    setDragOffset(null);

    if (event.type !== "pointerup") return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= swipeThreshold && Math.abs(x) > Math.abs(y)) {
      movePhoto(x < 0 ? 1 : -1);
    }
  }

  return (
    <div
      className="about-photo-frame"
      data-stacked={count > 1}
      data-dragging={dragging}
      data-shuffling={outgoing !== null}
      role={count > 1 ? "group" : undefined}
      aria-label={count > 1 ? t("Photo stack") : undefined}
      tabIndex={count > 1 ? 0 : undefined}
      onContextMenu={event => event.preventDefault()}
      onDragStart={event => event.preventDefault()}
      onPointerDown={startDrag}
      onPointerMove={trackDrag}
      onPointerUp={finishDrag}
      onPointerCancel={finishDrag}
      onLostPointerCapture={finishDrag}
      onKeyDown={event => {
        if (count < 2 || event.target !== event.currentTarget) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        movePhoto(event.key === "ArrowRight" ? 1 : -1);
      }}
    >
      {photos.map((photo, index) => {
        const depth = ((index - active) * stackDirection + count) % count;
        const shuffling = outgoing?.index === index;
        let style: CSSProperties | undefined;
        if (shuffling) {
          style = {
            "--photo-shuffle-start": `${outgoing.offset}px`,
            "--photo-shuffle-side": -direction,
          } as CSSProperties;
        } else if (depth === 0 && dragging) {
          style = { translate: `${dragOffset}px` };
        }
        return (
          <div className="about-photo-card" key={index} data-depth={depth} aria-hidden={depth > 0}
            data-shuffling={shuffling} style={style}
            onAnimationEnd={shuffling ? event => {
              if (event.target === event.currentTarget && event.animationName === "about-photo-shuffle") {
                setStack(current => current.outgoing === outgoing ? { ...current, outgoing: null } : current);
              }
            } : undefined}>
            {photo}
          </div>
        );
      })}
      {count > 1 && (
        <button className="about-photo-playback" type="button"
          aria-label={t(playing ? "Pause photos" : "Play photos")}
          onClick={() => setPlayback(!playing)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M4 3h2v8H4z M8 3h2v8H8z" : "M4.5 2.5v9L12 7z"} />
          </svg>
        </button>
      )}
    </div>
  );
}
