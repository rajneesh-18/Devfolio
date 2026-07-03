import anime from "animejs";

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#ec4899",
  "#22c55e",
  "#f59e0b",
  "#3b82f6",
];

/**
 * Fires a lightweight DOM confetti burst from the top-center of the viewport
 * using anime.js. Elements are cleaned up automatically when the animation
 * completes. No-op on the server or when reduced motion is preferred.
 */
export function fireConfetti(count = 80): void {
  if (typeof document === "undefined") {
    return;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const container = document.createElement("div");
  container.setAttribute("aria-hidden", "true");
  container.style.cssText =
    "position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden";
  document.body.appendChild(container);

  const pieces: HTMLElement[] = [];
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("div");
    const size = 6 + Math.random() * 8;
    piece.style.cssText = [
      "position:absolute",
      "top:-16px",
      `left:${50 + (Math.random() - 0.5) * 20}%`,
      `width:${size}px`,
      `height:${size * 0.5}px`,
      `background:${COLORS[i % COLORS.length]}`,
      `border-radius:${Math.random() > 0.5 ? "50%" : "2px"}`,
      "will-change:transform,opacity",
    ].join(";");
    container.appendChild(piece);
    pieces.push(piece);
  }

  anime({
    targets: pieces,
    translateX: () => anime.random(-260, 260),
    translateY: () => anime.random(300, 720),
    rotateZ: () => anime.random(-540, 540),
    opacity: [
      { value: 1, duration: 100 },
      { value: 0, duration: 900, delay: 500 },
    ],
    easing: "easeOutCubic",
    duration: () => anime.random(1400, 2200),
    delay: anime.stagger(8),
    complete: () => {
      container.remove();
    },
  });
}
