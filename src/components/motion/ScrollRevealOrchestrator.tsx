"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ENTRANCE_FALLBACK_MS = 4200;

export function ScrollRevealOrchestrator() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const nestedTargets = new Set<HTMLElement>();
    targets.forEach((target) => {
      if (target.parentElement?.closest<HTMLElement>("[data-reveal]")) nestedTargets.add(target);
    });
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let entranceObserver: MutationObserver | undefined;
    let entranceFallback: number | undefined;
    let initialized = false;

    const reveal = (target: HTMLElement) => {
      target.classList.add("is-revealed");
      observer?.unobserve(target);
    };

    const showEverything = () => {
      initialized = true;
      targets.forEach((target) => target.classList.add("is-revealed"));
      observer?.disconnect();
      observer = undefined;
      root.classList.add("reveal-ready");
    };

    const observeSections = () => {
      if (initialized) return;
      initialized = true;

      if (motionPreference.matches) {
        showEverything();
        return;
      }

      if (!("IntersectionObserver" in window)) {
        showEverything();
        return;
      }

      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.14) {
              reveal(entry.target as HTMLElement);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
      );

      // Animate the outermost marked group. Set nested targets visible first so their
      // own transitions cannot compound with the parent group's movement.
      nestedTargets.forEach((target) => target.classList.add("is-revealed"));

      targets.forEach((target) => {
        if (nestedTargets.has(target)) return;

        if (target.dataset.reveal === "auto") {
          const bounds = target.getBoundingClientRect();
          const centerOffset = bounds.left + bounds.width / 2 - window.innerWidth / 2;
          const centerBand = window.innerWidth * 0.08;
          const direction = Math.abs(centerOffset) <= centerBand || bounds.width >= window.innerWidth * 0.72
            ? "up"
            : centerOffset < 0
              ? "left"
              : "right";
          target.dataset.revealFrom = direction;
        }

        const direction = target.dataset.reveal === "auto"
          ? target.dataset.revealFrom
          : target.dataset.reveal;
        if (direction === "left" || direction === "right") {
          const bounds = target.getBoundingClientRect();
          const visibleEdgeFraction = window.innerWidth < 1024 ? 0.4 : 0.3;
          const startLeft = direction === "left"
            ? -bounds.width * (1 - visibleEdgeFraction)
            : window.innerWidth - bounds.width * visibleEdgeFraction;
          target.style.setProperty("--reveal-x-offset", `${startLeft - bounds.left}px`);
        }

        const siblings = Array.from(target.parentElement?.children ?? []).filter((element) =>
          element.matches("[data-reveal]")
        );
        const siblingIndex = siblings.indexOf(target);
        const requestedDelay = Number(target.dataset.revealDelay);
        const delayIndex = siblings.length > 1 ? siblingIndex : Number.isFinite(requestedDelay) ? requestedDelay - 1 : 0;
        target.style.setProperty("--reveal-delay", `${Math.min(Math.max(delayIndex, 0) * 65, 260)}ms`);

        if (target.classList.contains("is-revealed")) return;
        const bounds = target.getBoundingClientRect();
        // Reveal only content already in or above the viewport; leave below-fold items to the observer.
        if (bounds.bottom <= 0 || (bounds.top < window.innerHeight - 60 && bounds.bottom > 0)) {
          reveal(target);
        } else {
          observer?.observe(target);
        }
      });

      root.classList.add("reveal-ready");
    };

    const waitForEntrance = () => {
      const initialize = () => {
        if (entranceFallback !== undefined) window.clearTimeout(entranceFallback);
        entranceObserver?.disconnect();
        entranceObserver = undefined;
        observeSections();
      };

      if (!root.classList.contains("entrance-pending")) {
        observeSections();
        return;
      }

      entranceObserver = new MutationObserver(() => {
        if (root.classList.contains("entrance-pending")) return;
        initialize();
      });
      entranceObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
      entranceFallback = window.setTimeout(() => {
        entranceObserver?.disconnect();
        entranceObserver = undefined;
        showEverything();
      }, ENTRANCE_FALLBACK_MS);
    };

    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) showEverything();
    };

    waitForEntrance();
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
      entranceObserver?.disconnect();
      if (entranceFallback !== undefined) window.clearTimeout(entranceFallback);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
