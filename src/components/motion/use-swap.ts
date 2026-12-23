"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Animates the children of a box in whenever `value` changes, but not on first load. */
export function useSwap<T extends HTMLElement>(value: unknown) {
  const box = useRef<T>(null);
  const last = useRef(value);

  useEffect(() => {
    if (last.current === value || !box.current) return;
    last.current = value;
    const media = gsap.matchMedia();
    const children = Array.from(box.current.children);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        children,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "opacity,transform",
        },
      );
    });
    return () => media.revert();
  }, [value]);

  return box;
}
