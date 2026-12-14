"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export function CustomPaintbrushCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const brushIconRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetPosRef = useRef({ x: -100, y: -100 });
  const isHoveringRef = useRef(false);
  const isVisibleRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const syncEnabled = () => setEnabled(finePointer.matches);
    syncEnabled();
    const cursorEl = cursorRef.current;
    const brushEl = brushIconRef.current;
    if (!cursorEl || !brushEl) return;

    let lastTarget: Element | null = null;
    let pendingTarget: Element | null = null;
    let needsHitTest = false;
    let storyCursor = false;

    const render = () => {
      rafIdRef.current = null;
      if (document.hidden || !finePointer.matches || !isVisibleRef.current) return;

      const { x, y } = targetPosRef.current;
      // Read the hit target before writing transforms; only scrolling needs a hit test.
      const target = needsHitTest ? document.elementFromPoint(x, y) : pendingTarget;
      needsHitTest = false;
      const nextStoryCursor = Boolean(target?.closest("#story-reel"));
      const targetChanged = target !== lastTarget;
      const isClickable = targetChanged
        ? Boolean(target?.closest("a, button, [role='button'], input, [tabindex]"))
        : isHoveringRef.current;
      lastTarget = target;
      posRef.current.x = x;
      posRef.current.y = y;
      cursorEl.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (nextStoryCursor !== storyCursor) {
        storyCursor = nextStoryCursor;
        cursorEl.classList.toggle("is-story-cursor", storyCursor);
      }
      if (isClickable !== isHoveringRef.current) {
        isHoveringRef.current = isClickable;
        brushEl.style.transform = isClickable
          ? "scale(1.25) rotate(12deg)"
          : "scale(1) rotate(0deg)";
      }
    };

    const scheduleRender = () => {
      if (rafIdRef.current === null && finePointer.matches && !document.hidden && isVisibleRef.current) {
        rafIdRef.current = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!finePointer.matches || document.hidden) return;
      targetPosRef.current.x = event.clientX;
      targetPosRef.current.y = event.clientY;
      pendingTarget = event.target instanceof Element ? event.target : null;
      needsHitTest = false;
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        cursorEl.style.opacity = "1";
      }
      scheduleRender();
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      cursorEl.style.opacity = "0";
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    };

    const handleMouseEnter = () => {
      if (!finePointer.matches || document.hidden) return;
      isVisibleRef.current = true;
      cursorEl.style.opacity = "1";
      needsHitTest = true;
      scheduleRender();
    };

    const handleScroll = () => {
      needsHitTest = true;
      scheduleRender();
    };
    const handleAvailability = () => {
      syncEnabled();
      if (document.hidden || !finePointer.matches) handleMouseLeave();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter, { passive: true });
    document.addEventListener("visibilitychange", handleAvailability);
    finePointer.addEventListener("change", handleAvailability);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("visibilitychange", handleAvailability);
      finePointer.removeEventListener("change", handleAvailability);
      finePointer.removeEventListener("change", syncEnabled);
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
      isVisibleRef.current = false;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="snapart-custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] select-none opacity-0 will-change-transform"
      style={{
        transform: "translate3d(-100px, -100px, 0)",
      }}
    >
      {/* Tip of brush is located precisely at (0, 0) */}
      <div
        ref={brushIconRef}
        className="relative -top-2 -left-2 transition-transform duration-150 ease-out will-change-transform"
        style={{ transformOrigin: "0% 0%" }}
      >
        <Image
          src="/assets/icons/paintbrush-cursor.svg"
          alt="Paintbrush Cursor"
          width={44}
          height={44}
          loading="eager"
          className="w-11 h-11 drop-shadow-md select-none pointer-events-none"
        />
      </div>
      <div className="story-cursor-disc"><span className="font-pencil">SnapArt</span><span>IN THE MAKING ↗</span></div>
    </div>
  );
}
