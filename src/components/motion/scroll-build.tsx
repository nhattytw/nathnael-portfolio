"use client";

import type React from "react";
import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** How visible an unbuilt part is, so the diagram's outline shows instead of a blank gap. */
const GHOST = 0.15;

interface ScrollBuildProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Builds a diagram piece by piece as it scrolls up the screen, tied to the
 * scroll position, so scrolling back up takes it apart again.
 *
 * Mark the parts with `data-build`. A number groups parts into steps that
 * appear together (lowest first); an empty value means "next in page order".
 * SVG paths are drawn along their length, everything else fades and rises in
 * from a faint outline. `data-ghost="0"` hides a part fully until its step.
 */
export function ScrollBuild({ children, className }: ScrollBuildProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const root = ref.current;
        if (!root) return;
        const parts = gsap.utils.toArray<Element>("[data-build]", root);
        if (!parts.length) return;

        const steps = new Map<number, Element[]>();
        parts.forEach((el, i) => {
          const value = el.getAttribute("data-build");
          const step = value ? Number(value) : i;
          steps.set(step, [...(steps.get(step) ?? []), el]);
        });

        const tl = gsap.timeline({
          defaults: { duration: 1, ease: "power2.out" },
          scrollTrigger: { trigger: root, start: "top 85%", end: "bottom 65%", scrub: 0.8 },
        });

        [...steps.keys()]
          .sort((a, b) => a - b)
          .forEach((step, n) => {
            const els = steps.get(step) ?? [];
            // Dashed paths keep their dashes, so they fade rather than draw.
            const isLine = (el: Element) => el.tagName === "path" && !el.hasAttribute("stroke-dasharray");
            const lines = els.filter(isLine);
            const shapes = els.filter((el) => !isLine(el));
            const at = n === 0 ? 0 : "-=0.5";

            if (lines.length) tl.fromTo(lines, { drawSVG: "0%" }, { drawSVG: "100%", stagger: 0.12 }, at);
            if (shapes.length) {
              tl.fromTo(
                shapes,
                { opacity: (_: number, el: Element) => Number(el.getAttribute("data-ghost") ?? GHOST), y: 12 },
                { opacity: 1, y: 0, stagger: 0.1 },
                lines.length ? "<" : at
              );
            }
          });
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
