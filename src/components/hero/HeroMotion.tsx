"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface HeroMotionProps {
  children: ReactNode;
}

export function HeroMotion({ children }: HeroMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    root.classList.add("has-entered");
    return () => root.classList.remove("has-entered");
  }, []);

  return (
    <div ref={rootRef} className="hero-motion">
      {children}
    </div>
  );
}
