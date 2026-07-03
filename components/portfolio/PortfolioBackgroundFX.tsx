"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { TemplateId } from "@/types";

const THEME_COLORS: Record<TemplateId, number> = {
  minimal: 0x94a3b8,
  darkpro: 0x34d399,
  gradient: 0xffffff,
};

/**
 * A subtle, theme-aware particle field rendered behind a portfolio hero.
 * Colors adapt to the active template. Client-only and fully disposed on
 * unmount; respects prefers-reduced-motion.
 */
export default function PortfolioBackgroundFX({
  variant,
}: {
  variant: TemplateId;
}): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 26;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const count = 550;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 1) {
      positions[i] = (Math.random() - 0.5) * 70;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: THEME_COLORS[variant],
      size: 0.22,
      transparent: true,
      opacity: variant === "minimal" ? 0.5 : 0.75,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const pointer = { x: 0, y: 0 };
    function handlePointerMove(event: MouseEvent): void {
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
    }
    window.addEventListener("mousemove", handlePointerMove);

    function handleResize(): void {
      if (!container) {
        return;
      }
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    function animate(): void {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        points.rotation.y = elapsed * 0.05;
        points.rotation.x = Math.sin(elapsed * 0.15) * 0.1;
      }
      camera.position.x += (pointer.x * 3 - camera.position.x) * 0.04;
      camera.position.y += (-pointer.y * 3 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
