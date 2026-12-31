"use client";

import { type ReactNode, useEffect, useRef } from "react";

const REST_TRANSFORM =
  "perspective(1200px) rotateX(0deg) rotateY(0deg) rotateZ(-2.5deg) translate3d(0, 0, 0)";

export function PhoneTiltFrame({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const section = host?.closest("section") ?? host;
    const wrapper = wrapperRef.current;
    const sheen = sheenRef.current;
    if (!section || !wrapper) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));

      const rotateY = nx * 26;
      const rotateX = -ny * 18;
      const rotateZ = nx * 5;
      const tx = nx * 16;
      const ty = ny * 10;

      wrapper.style.transitionDuration = "160ms";
      wrapper.style.transitionTimingFunction = "cubic-bezier(0.22, 1, 0.36, 1)";
      wrapper.style.transform = `perspective(1200px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${rotateZ.toFixed(2)}deg) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;

      if (sheen) {
        const sx = ((nx + 0.5) * 100).toFixed(1);
        const sy = ((ny + 0.5) * 100).toFixed(1);
        sheen.style.opacity = "1";
        sheen.style.background = `radial-gradient(300px circle at ${sx}% ${sy}%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 38%, transparent 72%)`;
      }
    };

    const handleLeave = () => {
      wrapper.style.transitionDuration = "700ms";
      wrapper.style.transitionTimingFunction = "cubic-bezier(0.22, 1, 0.36, 1)";
      wrapper.style.transform = REST_TRANSFORM;

      if (sheen) {
        sheen.style.opacity = "0";
      }
    };

    section.addEventListener("mousemove", handleMove);
    section.addEventListener("mouseleave", handleLeave);

    return () => {
      section.removeEventListener("mousemove", handleMove);
      section.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      className="relative mx-auto w-72 max-w-full py-3 select-none sm:w-76 lg:mx-auto lg:w-78"
    >
      <div
        ref={wrapperRef}
        className="relative transition-transform will-change-transform motion-reduce:transform-none! motion-reduce:transition-none"
        style={{ transform: REST_TRANSFORM }}
      >
        {children}
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] z-30 rounded-[41px] opacity-0 transition-opacity duration-300"
        />
      </div>
    </div>
  );
}
