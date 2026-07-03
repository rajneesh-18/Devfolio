"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** When true, direct children animate in with a stagger. */
  stagger?: boolean;
}

/**
 * Fades and slides its content into view using anime.js the first time it
 * enters the viewport. Respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  stagger = false,
}: RevealProps): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets =
      stagger && element.children.length > 0
        ? Array.from(element.children)
        : element;

    if (prefersReducedMotion) {
      anime.set(targets, { opacity: 1, translateY: 0 });
      return;
    }

    // Hide before the reveal to avoid a flash of unstyled content.
    anime.set(targets, { opacity: 0, translateY: 10 });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets,
              opacity: [0, 1],
              translateY: [10, 0],
              easing: "easeOutQuad",
              duration: 500,
              delay: stagger ? anime.stagger(70, { start: delay }) : delay,
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [delay, stagger]);

  return (
    <div ref={ref} className={cn(stagger ? undefined : "opacity-0", className)}>
      {children}
    </div>
  );
}
