"use client";

import { useEffect, useRef, useState } from "react";

const COUNT_DURATION_MS = 1800;
const ENTRANCE_FALLBACK_MS = 4200;

function formatValue(value: number, suffix: string) {
  return `${value.toLocaleString("en-US")}${suffix}`;
}

export function AnimatedStatValue({ value }: { value: string }) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const match = value.match(/[\d,]+/);
    const target = match ? Number(match[0].replaceAll(",", "")) : Number.NaN;
    if (!Number.isFinite(target)) return;

    const suffix = match ? value.slice((match.index ?? 0) + match[0].length) : "";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    let started = false;
    let frame = 0;
    let entranceObserver: MutationObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;
    let entranceFallback: number | undefined;

    const cleanupObservers = () => {
      entranceObserver?.disconnect();
      if (entranceFallback !== undefined) window.clearTimeout(entranceFallback);
      visibilityObserver?.disconnect();
    };

    const beginVisibilityObservation = () => {
      if (entranceFallback !== undefined) window.clearTimeout(entranceFallback);
      entranceObserver?.disconnect();
      entranceObserver = undefined;
      observeWhenVisible();
    };

    const animate = () => {
      if (started || reducedMotion.matches) {
        if (reducedMotion.matches) setDisplayValue(formatValue(target, suffix));
        return;
      }
      started = true;
      setDisplayValue(formatValue(0, suffix));
      const startedAt = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / COUNT_DURATION_MS, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(formatValue(Math.round(target * eased), suffix));
        if (progress < 1) frame = window.requestAnimationFrame(tick);
      };

      frame = window.requestAnimationFrame(tick);
    };

    const observeWhenVisible = () => {
      if (reducedMotion.matches) {
        setDisplayValue(formatValue(target, suffix));
        return;
      }
      if (!("IntersectionObserver" in window)) {
        animate();
        return;
      }

      visibilityObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.25)) return;
          animate();
          visibilityObserver?.disconnect();
        },
        { threshold: 0.25 }
      );
      visibilityObserver.observe(element);
    };

    if (root.classList.contains("entrance-pending")) {
      entranceObserver = new MutationObserver(() => {
        if (root.classList.contains("entrance-pending")) return;
        beginVisibilityObservation();
      });
      entranceObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
      entranceFallback = window.setTimeout(beginVisibilityObservation, ENTRANCE_FALLBACK_MS);
    } else {
      observeWhenVisible();
    }

    const handleMotionChange = () => {
      if (reducedMotion.matches) {
        window.cancelAnimationFrame(frame);
        cleanupObservers();
        setDisplayValue(formatValue(target, suffix));
      }
    };
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      cleanupObservers();
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [value]);

  return <span ref={elementRef} aria-label={value} aria-live="off">{displayValue}</span>;
}
