"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";
import { generalData } from "@/lib/generalData";

const ROLES = generalData.roles;

/**
 * Holds each role, then scrambles it letter by letter into the next. The
 * first role renders in full on the server; the loop only starts after mount
 * and never runs for visitors who prefer reduced motion.
 */
export function HeroRole() {
  const textRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (ROLES.length < 2) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const tl = gsap.timeline({ repeat: -1 });
      ROLES.forEach((_, i) => {
        tl.to(
          textRef.current,
          {
            duration: 1.3,
            ease: "none",
            scrambleText: { text: ROLES[(i + 1) % ROLES.length], chars: "lowerCase", speed: 0.4 },
          },
          "+=2.2"
        );
      });
    });
  });

  return (
    <p className="flex items-center gap-3 font-mono text-sm" aria-label={ROLES.join(", ")}>
      <span className="label" aria-hidden>
        Role
      </span>
      <span className="h-px w-6 bg-line" aria-hidden />
      <span aria-hidden className="text-foreground">
        <span ref={textRef}>{ROLES[0]}</span>
        <span className="animate-caret ml-0.5 inline-block h-[1.1em] w-px translate-y-[0.2em] bg-primary" />
      </span>
    </p>
  );
}
