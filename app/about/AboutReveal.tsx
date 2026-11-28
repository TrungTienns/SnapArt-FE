"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function AboutReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>("[data-about-reveal]");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!elements || motion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.removeAttribute("data-reveal-pending");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    // Keep content readable without JavaScript; animate only content below the fold.
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        element.setAttribute("data-reveal-pending", "");
        observer.observe(element);
      }
    });
    const showAll = () => {
      if (motion.matches) {
        observer.disconnect();
        elements.forEach((element) => element.removeAttribute("data-reveal-pending"));
      }
    };
    motion.addEventListener("change", showAll);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", showAll);
      elements.forEach((element) => element.removeAttribute("data-reveal-pending"));
    };
  }, []);

  return <div ref={root}>{children}</div>;
}
