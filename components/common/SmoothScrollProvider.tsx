"use client";

import { useEffect, useRef } from "react";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

function SmoothScrollController({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const initialVisit = useRef(true);

  useEffect(() => {
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isReload = initialVisit.current && navigation?.type === "reload";
    initialVisit.current = false;
    const previousRestoration = history.scrollRestoration;
    if (isReload) {
      history.scrollRestoration = "manual";
      // A retained section fragment would otherwise jump back down after refresh.
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panelMotion = { panelSnap: true };
    let panelSettledAt = -Infinity;
    let panelDirection = 0;
    const isPanelMoving = () => lenis.isScrolling === "smooth" && lenis.userData === panelMotion;
    // Ease into and out of panel transitions without rushing through the middle.
    const sectionEasing = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

    const panelElements = pathname === "/"
      ? Array.from(document.querySelectorAll<HTMLElement>("main > section, main > footer"))
      : [];
    let boundsDirty = true;
    let bounds: { element: HTMLElement; top: number; height: number }[] = [];
    const invalidateBounds = () => { boundsDirty = true; };
    const panelResize = new ResizeObserver(invalidateBounds);
    panelElements.forEach((panel) => panelResize.observe(panel));
    window.addEventListener("resize", invalidateBounds, { passive: true });

    const navigatePanel = (direction: number, distance: number) => {
      if (pathname !== "/" || reducedMotion.matches || document.fullscreenElement || document.querySelector("[data-home-intro]")) return false;
      const y = window.scrollY;
      if (boundsDirty) {
        bounds = panelElements.map((element) => ({
          element, top: element.getBoundingClientRect().top + y, height: element.offsetHeight,
        }));
        boundsDirty = false;
      }
      const panels = bounds;
      const viewport = window.innerHeight;
      const activeIndex = panels.findIndex(panel => y >= panel.top - 3 && y < panel.top + panel.height - 3);
      if (activeIndex < 0) return false;
      const active = panels[activeIndex];
      const top = active.top;
      const end = Math.max(top, top + active.height - viewport);
      let target: number | undefined;

      if (active.element.hasAttribute("data-scroll-snap")) {
        if (direction > 0) {
          if (y < end - 4) {
            if (y + distance >= end) target = end;
          } else {
            const next = panels[activeIndex + 1];
            if (next) target = next.top;
          }
        } else if (y > top + 4) {
          if (y - distance <= top) target = top;
        } else {
          const previous = panels[activeIndex - 1];
          if (previous) {
            const previousTop = previous.top;
            target = Math.max(previousTop, previousTop + previous.height - viewport);
          }
        }
      } else {
        // Catch entry into a snapping panel without constraining long galleries.
        const neighbour = panels[activeIndex + direction];
        if (neighbour?.element.hasAttribute("data-scroll-snap")) {
          const neighbourTop = neighbour.top;
          const boundary = direction > 0 ? neighbourTop : Math.max(neighbourTop, neighbourTop + neighbour.height - viewport);
          if ((direction > 0 && y + distance >= boundary) || (direction < 0 && y - distance <= boundary)) target = boundary;
        }
      }
      if (target === undefined || Math.abs(target - y) < 2) return false;
      panelDirection = direction;
      const travel = Math.abs(target - y) / viewport;
      const duration = Math.min(1.6, Math.max(0.65, 1.4 * Math.sqrt(travel)));
      lenis.scrollTo(target, {
        duration,
        easing: sectionEasing,
        force: true,
        userData: panelMotion,
        onComplete: () => { panelSettledAt = performance.now(); },
      });
      return true;
    };

    const lenis: Lenis = new Lenis({
      // Observe the page content, whose height changes on client-side navigation.
      content: document.body,
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: !reducedMotion.matches,
      touchMultiplier: 1,
      anchors: { duration: 1.35, easing: sectionEasing },
      virtualScroll: ({ deltaX, deltaY, event }) => {
        if (pathname !== "/" || reducedMotion.matches || !(event instanceof WheelEvent) || event.ctrlKey || Math.abs(deltaX) > Math.abs(deltaY) || deltaY === 0) return true;
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest("input, textarea, select, [contenteditable], [data-lenis-prevent]")) return true;
        const direction = Math.sign(deltaY);
        // Ignore the brief momentum tail without extending the lock on every wheel event.
        const settling = direction === panelDirection && performance.now() - panelSettledAt < 140;
        const captured = isPanelMoving() || settling || navigatePanel(direction, Math.abs(deltaY));
        if (captured && event.cancelable) event.preventDefault();
        return !captured;
      },
    });

    const resetAfterReload = () => {
      if (isReload) lenis.scrollTo(0, { immediate: true, force: true });
    };
    resetAfterReload();
    window.addEventListener("load", resetAfterReload, { once: true });

    const handleKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((event.target as Element | null)?.closest("input, textarea, select, button, a, [contenteditable], video, [data-lenis-prevent]")) return;
      const direction = ["ArrowDown", "PageDown", " "].includes(event.key) ? (event.shiftKey ? -1 : 1) : ["ArrowUp", "PageUp"].includes(event.key) ? -1 : 0;
      if (!direction) return;
      if (isPanelMoving() || navigatePanel(direction, window.innerHeight)) event.preventDefault();
    };
    window.addEventListener("keydown", handleKey);

    let rafId: number | null = null;
    function raf(time: number) {
      rafId = null;
      if (document.hidden) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    const syncVisibility = () => {
      if (document.hidden) {
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (rafId === null) {
        rafId = requestAnimationFrame(raf);
      }
    };
    document.addEventListener("visibilitychange", syncVisibility);
    syncVisibility();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      panelResize.disconnect();
      window.removeEventListener("resize", invalidateBounds);
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("load", resetAfterReload);
      history.scrollRestoration = previousRestoration;
      lenis.destroy();
    };
    // Dispose of momentum and panel targets before entering another route.
  }, [pathname]);

  return <>{children}</>;
}

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <SmoothScrollController>{children}</SmoothScrollController>
    </Suspense>
  );
}
