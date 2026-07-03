"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";
import { cn } from "@/lib/utils";

interface AnimatedHeadingProps {
  text: string;
  className?: string;
  /** Optional word indices to render with the gradient accent style. */
  highlightFrom?: number;
}

/**
 * Splits a headline into words and staggers each into place with anime.js on
 * mount for a Showwcase-style entrance.
 */
export default function AnimatedHeading({
  text,
  className,
  highlightFrom,
}: AnimatedHeadingProps): React.JSX.Element {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const spans = element.querySelectorAll("[data-word]");
    if (prefersReducedMotion) {
      anime.set(spans, { opacity: 1, translateY: 0 });
      return;
    }

    anime({
      targets: spans,
      opacity: [0, 1],
      translateY: [12, 0],
      easing: "easeOutQuad",
      duration: 600,
      delay: anime.stagger(55, { start: 100 }),
    });
  }, []);

  return (
    <h1 ref={ref} className={cn(className)}>
      {words.map((word, index) => {
        const highlighted =
          typeof highlightFrom === "number" && index >= highlightFrom;
        return (
          <span
            key={`${word}-${index}`}
            data-word
            className={cn(
              "inline-block opacity-0",
              index < words.length - 1 && "mr-[0.25em]",
              highlighted && "text-primary"
            )}
          >
            {word}
          </span>
        );
      })}
    </h1>
  );
}
