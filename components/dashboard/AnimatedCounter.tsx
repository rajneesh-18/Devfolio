"use client";

import { useEffect, useRef } from "react";
import anime from "animejs";

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
}

/**
 * Counts up from 0 to `value` with anime.js the first time it scrolls into
 * view. Falls back to the final value when reduced motion is preferred.
 */
export default function AnimatedCounter({
  value,
  duration = 1400,
  className,
}: AnimatedCounterProps): React.JSX.Element {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }

    element.textContent = "0";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      element.textContent = value.toLocaleString();
      return;
    }

    const counter = { current: 0 };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }
          anime({
            targets: counter,
            current: value,
            round: 1,
            easing: "easeOutExpo",
            duration,
            update: () => {
              element.textContent = counter.current.toLocaleString();
            },
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={className}>
      {value.toLocaleString()}
    </span>
  );
}
