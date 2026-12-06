"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND_INFO } from "@/data/siteContent";

const INTRO_DURATION_MS = 3300;
const DISMISS_DURATION_MS = 700;
const SAFETY_FINISH_MS = 4500;

export function EntranceExperience() {
  const [visible, setVisible] = useState(true);
  const [dismissing, setDismissing] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);
  const fillTimerRef = useRef<number | null>(null);
  const dismissTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
    if (fillTimerRef.current !== null) window.clearTimeout(fillTimerRef.current);
    if (dismissTimerRef.current !== null) window.clearTimeout(dismissTimerRef.current);
    if (safetyTimerRef.current !== null) window.clearTimeout(safetyTimerRef.current);
    document.documentElement.classList.remove("entrance-pending");
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const overlay = overlayRef.current;
    const progress = progressRef.current;
    if (!overlay || !progress) {
      finish();
      return;
    }

    const totalDuration = INTRO_DURATION_MS + DISMISS_DURATION_MS;
    const startedAt = performance.now();
    const previousOverflow = document.body.style.overflow;
    let dismissStarted = false;
    document.documentElement.classList.add("entrance-pending");
    document.body.style.overflow = "hidden";
    progress.style.transform = "scaleX(0)";

    safetyTimerRef.current = window.setTimeout(finish, SAFETY_FINISH_MS);
    const beginDismiss = () => {
      if (finishedRef.current || dismissStarted) return;
      dismissStarted = true;
      if (fillTimerRef.current !== null) window.clearTimeout(fillTimerRef.current);
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      progress.style.transform = "scaleX(1)";
      document.documentElement.classList.remove("entrance-pending");
      setDismissing(true);
      const remaining = Math.max(0, totalDuration - (performance.now() - startedAt));
      dismissTimerRef.current = window.setTimeout(finish, remaining);
    };

    const animateProgress = (now: number) => {
      if (finishedRef.current) return;
      const amount = Math.min((now - startedAt) / INTRO_DURATION_MS, 1);
      progress.style.transform = `scaleX(${amount})`;

      if (amount >= 1) {
        beginDismiss();
        return;
      }

      frameRef.current = window.requestAnimationFrame(animateProgress);
    };

    frameRef.current = window.requestAnimationFrame(animateProgress);
    fillTimerRef.current = window.setTimeout(beginDismiss, INTRO_DURATION_MS);

    return () => {
      if (frameRef.current !== null) window.cancelAnimationFrame(frameRef.current);
      if (fillTimerRef.current !== null) window.clearTimeout(fillTimerRef.current);
      if (dismissTimerRef.current !== null) window.clearTimeout(dismissTimerRef.current);
      if (safetyTimerRef.current !== null) window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
      document.documentElement.classList.remove("entrance-pending");
      document.body.style.overflow = previousOverflow;
    };
  }, [finish, visible]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className={`entrance-experience${dismissing ? " is-dismissing" : ""}`}
      role="status"
      aria-label="Spoorthy Developers"
    >
      <div className="entrance-backdrop" aria-hidden="true">
        <Image
          src={BRAND_INFO.heroVisualPath}
          alt=""
          fill
          priority
          sizes="100vw"
          unoptimized
          className="entrance-backdrop-image"
          draggable={false}
        />
      </div>
      <div className="entrance-shade" aria-hidden="true" />

      <button className="entrance-skip" type="button" onClick={finish}>
        Skip Intro
      </button>

      <div className="entrance-center">
        <div className="entrance-emblem">
          <Image
            src="/assets/brand/logo-mark.png"
            alt=""
            width={112}
            height={112}
            priority
            draggable={false}
          />
        </div>

        <p className="entrance-title">{BRAND_INFO.name}</p>

        <div className="entrance-progress-track" aria-hidden="true">
          <span ref={progressRef} className="entrance-progress-fill" />
        </div>
      </div>
    </div>
  );
}
