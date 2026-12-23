"use client";

import type React from "react";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** How visible an icon is before it's built, so the cards never look empty. */
const GHOST = 0.15;

/**
 * Fills in the toolkit icons one by one as the group scrolls up the screen,
 * tied to the scroll position like the project diagrams, so scrolling back up
 * fades them out again. Pointing at a card lifts and tilts its
 * icon with a small spring.
 *
 * Mark each card with `data-skill` and its icon wrapper with `data-skill-icon`.
 */
export function IconBuild({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = ref.current;
        if (!root) return;
        const icons = gsap.utils.toArray<HTMLElement>("[data-skill-icon]", root);
        if (!icons.length) return;

        gsap.timeline({ scrollTrigger: { trigger: root, start: "top 85%", end: "bottom 60%", scrub: 0.8 } }).fromTo(
          icons,
          { opacity: GHOST, scale: 0.7, y: 6 },
          { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.3, ease: "power2.out" }
        );

        // Hover moves the inner svg, so it never fights the scroll build on the wrapper.
        const cleanups = gsap.utils.toArray<HTMLElement>("[data-skill]", root).map((card) => {
          const svg = card.querySelector("svg");
          if (!svg) return () => {};
          const lift = () => gsap.to(svg, { y: -4, rotate: -12, scale: 1.18, duration: 0.5, ease: "back.out(3)", overwrite: true });
          const settle = () => gsap.to(svg, { y: 0, rotate: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.5)", overwrite: true });
          card.addEventListener("pointerenter", lift);
          card.addEventListener("pointerleave", settle);
          return () => {
            card.removeEventListener("pointerenter", lift);
            card.removeEventListener("pointerleave", settle);
          };
        });
        return () => cleanups.forEach((c) => c());
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
