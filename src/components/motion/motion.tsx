"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

const from = (el: HTMLElement, start: gsap.TweenVars, duration: number) =>
  gsap.from(el, {
    ...start,
    duration,
    ease: "power3.out",
    clearProps: "transform,opacity",
    paused: true,
  });

/**
 * Runs the entrances. Add data-m to an element to use one. Each waits, paused at its first
 * frame, until it is well into view, plays once, and leaves nothing behind.
 */
const kinds: Record<string, (el: HTMLElement) => gsap.core.Animation> = {
  // Somebody turns the lamp on: it catches, dips once, and the dark lifts.
  lamp: (el) =>
    gsap
      .timeline({ paused: true })
      .set(el, { opacity: 0.94 })
      .to(el, { opacity: 0.5, duration: 0.3 }, 0.35)
      .to(el, { opacity: 0.64, duration: 0.26 })
      .to(el, { opacity: 0, duration: 1.3, ease: "power1.out", clearProps: "opacity" }),
  // Words the lamp finds.
  lit: (el) =>
    gsap.fromTo(
      el,
      { opacity: 0 },
      { opacity: 1, duration: 1.3, delay: 0.5, clearProps: "opacity", paused: true },
    ),
  // The two halves of the last question step apart to let her through.
  left: (el) => from(el, { xPercent: 34, opacity: 0 }, 1.5),
  right: (el) => from(el, { xPercent: -34, opacity: 0 }, 1.5),
  // Photos start a little too close and ease back into their frames.
  settle: (el) => from(el, { scale: 1.08 }, 2.4),
};

export function Motion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const waiting = new Map<Element, gsap.core.Animation>();
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            if (!isIntersecting && boundingClientRect.top > 0) return;
            waiting.get(target)?.play();
            observer.unobserve(target);
          }),
        { rootMargin: "0px 0px -12% 0px" },
      );
      document.querySelectorAll<HTMLElement>("[data-m]").forEach((el) => {
        const make = kinds[el.dataset.m ?? ""];
        if (!make) return;
        // Paused animations are drawn at their first frame, so nothing jumps.
        waiting.set(el, make(el).progress(0.0001).pause());
        observer.observe(el);
      });
      return () => observer.disconnect();
    });

    // From here on nothing waits for the script.
    document.documentElement.classList.remove("motion");
    return () => media.revert();
  }, [pathname]);

  return null;
}
