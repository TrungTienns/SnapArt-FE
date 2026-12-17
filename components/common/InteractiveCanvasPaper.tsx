"use client";

import { useEffect, useRef, useState } from "react";
import { useDrawingMessages } from "@/locales/use-header-messages";

interface Point {
  x: number;
  y: number;
}

interface StrokeSegment {
  p0: Point;
  p1: Point;
  p2: Point;
  color: string;
  width: number;
  createdAt: number;
}

// Vibrant Artistic Acrylic / Watercolor Palette
const ART_PALETTE = [
  "#f2b8cb", // Pastel Rose
  "#ffbe0b", // Warm Amber
  "#fb5607", // Orange Coral
  "#ff006e", // Magenta Rose
  "#8338ec", // Violet
  "#3a86ff", // Bright Cobalt Blue
  "#06d6a0", // Emerald Green
  "#411f15", // Deep Espresso
];

interface InteractiveCanvasPaperProps {
  /** Bounding element whose rect defines the allowed drawing area.
   *  If not provided, the full canvas is used (legacy behaviour). */
  drawAreaRef?: React.RefObject<HTMLElement | null>;
}

export function InteractiveCanvasPaper({ drawAreaRef }: InteractiveCanvasPaperProps) {
  const t = useDrawingMessages();
  const [drawingEnabled, setDrawingEnabled] = useState(false);
  const drawingEnabledRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const segmentsRef = useRef<StrokeSegment[]>([]);
  const pointsBufferRef = useRef<Point[]>([]);
  const lastColorIndexRef = useRef<number>(0);
  const lastWidthRef = useRef<number>(12);
  const animationFrameRef = useRef<number | null>(null);
  const isLoopRunningRef = useRef<boolean>(false);

  // Cache bounding rects to avoid forced synchronous layout reflows during mousemove
  const cachedCanvasRectRef = useRef<DOMRect | null>(null);
  const cachedDrawRectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rectsDirty = true;
    let canvasInView = true;
    let canvasWidth = 0;
    let canvasHeight = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canRender = () => canvasInView && !document.hidden && !reducedMotion.matches;

    const updateRects = () => {
      cachedCanvasRectRef.current = canvas.getBoundingClientRect();
      if (drawAreaRef?.current) {
        cachedDrawRectRef.current = drawAreaRef.current.getBoundingClientRect();
      } else {
        cachedDrawRectRef.current = cachedCanvasRectRef.current;
      }
      rectsDirty = false;
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2x to avoid massive 4K fillrate drops
      const width = Math.floor(rect.width * dpr);
      const height = Math.floor(rect.height * dpr);
      canvasWidth = rect.width;
      canvasHeight = rect.height;
      // Browser chrome changes can resize the window without changing the canvas.
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      updateRects();
    };

    resizeCanvas();
    const invalidateRects = () => { rectsDirty = true; };
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("scroll", invalidateRects, { passive: true });

    // Life duration before full disappearance (3s)
    const LIFE_SPAN = 6000;

    const render = () => {
      if (!canRender()) {
        isLoopRunningRef.current = false;
        animationFrameRef.current = null;
        return;
      }
      const now = performance.now();
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      let activeCount = 0;
      const segments = segmentsRef.current;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const len = segments.length;

      for (let i = 0; i < len; i++) {
        const seg = segments[i];
        const age = now - seg.createdAt;

        if (age < LIFE_SPAN) {
          const progress = age / LIFE_SPAN;
          const opacity = Math.max(0, 1 - progress * progress);

          ctx.beginPath();
          ctx.moveTo(seg.p0.x, seg.p0.y);
          ctx.quadraticCurveTo(seg.p1.x, seg.p1.y, seg.p2.x, seg.p2.y);

          ctx.strokeStyle = seg.color;
          ctx.lineWidth = seg.width;
          ctx.globalAlpha = opacity;
          ctx.stroke();

          segments[activeCount++] = seg;
        }
      }

      segments.length = activeCount;
      ctx.globalAlpha = 1;

      // STOP RAF loop when no segments are active, saving 100% idle CPU & GPU cycles
      if (activeCount > 0) {
        animationFrameRef.current = requestAnimationFrame(render);
      } else {
        isLoopRunningRef.current = false;
        animationFrameRef.current = null;
      }
    };

    const ensureRenderLoop = () => {
      if (canRender() && !isLoopRunningRef.current) {
        isLoopRunningRef.current = true;
        animationFrameRef.current = requestAnimationFrame(render);
      }
    };

    const syncVisibility = () => {
      pointsBufferRef.current = [];
      rectsDirty = true;
      if (!canRender()) {
        if (animationFrameRef.current !== null) cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
        isLoopRunningRef.current = false;
      } else if (segmentsRef.current.length) {
        ensureRenderLoop();
      }
    };
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      canvasInView = entry.isIntersecting;
      syncVisibility();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener("visibilitychange", syncVisibility);
    reducedMotion.addEventListener("change", syncVisibility);
    // Resume fading any retained strokes after changing drawing modes.
    if (segmentsRef.current.length) ensureRenderLoop();

    // Listen to global window mousemove so mouse movement over ANY element
    // triggers drawing seamlessly, using cached rects to avoid layout reflows.
    let activePointer: number | null = null;

    const addPoint = (e: { clientX: number; clientY: number }) => {
      if (!canRender()) return;
      if (rectsDirty) updateRects();
      let canvasRect = cachedCanvasRectRef.current;
      let drawRect = cachedDrawRectRef.current;

      if (!canvasRect || !drawRect) {
        updateRects();
        canvasRect = cachedCanvasRectRef.current;
        drawRect = cachedDrawRectRef.current;
        if (!canvasRect || !drawRect) return;
      }

      // Fast boundary check using cached rects
      if (
        e.clientX < drawRect.left ||
        e.clientX > drawRect.right ||
        e.clientY < drawRect.top ||
        e.clientY > drawRect.bottom
      ) {
        pointsBufferRef.current = [];
        return;
      }

      const currentPoint: Point = {
        x: e.clientX - canvasRect.left,
        y: e.clientY - canvasRect.top,
      };

      const pts = pointsBufferRef.current;

      // Ignore sub-pixel samples while preserving slow, continuous strokes.
      if (pts.length > 0) {
        const last = pts[pts.length - 1];
        const dx = currentPoint.x - last.x;
        const dy = currentPoint.y - last.y;
        if (dx * dx + dy * dy < 1) {
          return;
        }
      }

      pts.push(currentPoint);

      if (pts.length >= 3) {
        const p0 = pts[pts.length - 3];
        const p1 = pts[pts.length - 2];
        const p2 = pts[pts.length - 1];

        const startPoint: Point = {
          x: (p0.x + p1.x) / 2,
          y: (p0.y + p1.y) / 2,
        };
        const endPoint: Point = {
          x: (p1.x + p2.x) / 2,
          y: (p1.y + p2.y) / 2,
        };

        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        const targetWidth = Math.max(6, Math.min(15, 13 - dist * 0.15));
        lastWidthRef.current += (targetWidth - lastWidthRef.current) * 0.25;

        const currentColor =
          ART_PALETTE[Math.floor(lastColorIndexRef.current) % ART_PALETTE.length];
        lastColorIndexRef.current += 0.05;

        segmentsRef.current.push({
          p0: startPoint,
          p1: p1,
          p2: endPoint,
          color: currentColor,
          width: lastWidthRef.current,
          createdAt: performance.now(),
        });

        // Cap segments to prevent memory creep during prolonged fast drawing
        if (segmentsRef.current.length > 1200) {
          segmentsRef.current.shift();
        }

        if (pts.length > 4) {
          pts.shift();
        }

        // Awake render loop if it was asleep
        ensureRenderLoop();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      // Touch is handled separately to prevent native scrolling on mobile Safari.
      if (event.pointerType === "touch") return;
      if (event.pointerType !== "mouse" && event.pointerId !== activePointer) return;
      const samples = event.getCoalescedEvents?.() ?? [];
      for (const sample of samples.length ? samples : [event]) addPoint(sample);
    };

    let activeTouch: number | null = null;
    const startTouch = (event: TouchEvent) => {
      if (!drawingEnabledRef.current || activeTouch !== null || event.touches.length !== 1) return;
      const touch = event.changedTouches[0];
      activeTouch = touch.identifier;
      if (event.cancelable) event.preventDefault();
      updateRects();
      pointsBufferRef.current = [];
      addPoint(touch);
      const first = pointsBufferRef.current[0];
      if (first) pointsBufferRef.current.push({ ...first });
    };
    const moveTouch = (event: TouchEvent) => {
      if (activeTouch === null) return;
      if (event.cancelable) event.preventDefault();
      const touch = Array.from(event.touches).find(item => item.identifier === activeTouch);
      if (touch) addPoint(touch);
    };
    const endTouch = (event: TouchEvent) => {
      if (!Array.from(event.changedTouches).some(item => item.identifier === activeTouch)) return;
      activeTouch = null;
      pointsBufferRef.current = [];
    };

    const startStroke = (event: PointerEvent) => {
      if (!drawingEnabledRef.current || event.pointerType === "touch" || !event.isPrimary || event.button !== 0) return;
      activePointer = event.pointerId;
      pointsBufferRef.current = [];
      updateRects();
      canvas.setPointerCapture(event.pointerId);
      handlePointerMove(event);
      // Seed the curve so even a short swipe leaves a mark.
      const first = pointsBufferRef.current[0];
      if (first) pointsBufferRef.current.push({ ...first });
    };
    const endStroke = (event: PointerEvent) => {
      if (event.pointerId !== activePointer) return;
      activePointer = null;
      pointsBufferRef.current = [];
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    canvas.addEventListener("touchstart", startTouch, { passive: false });
    canvas.addEventListener("touchmove", moveTouch, { passive: false });
    canvas.addEventListener("touchend", endTouch);
    canvas.addEventListener("touchcancel", endTouch);
    canvas.addEventListener("pointerdown", startStroke);
    canvas.addEventListener("pointerup", endStroke);
    canvas.addEventListener("pointercancel", endStroke);
    canvas.addEventListener("lostpointercapture", endStroke);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", invalidateRects);
      document.removeEventListener("visibilitychange", syncVisibility);
    reducedMotion.removeEventListener("change", syncVisibility);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("touchstart", startTouch);
      canvas.removeEventListener("touchmove", moveTouch);
      canvas.removeEventListener("touchend", endTouch);
      canvas.removeEventListener("touchcancel", endTouch);
      canvas.removeEventListener("pointerdown", startStroke);
      canvas.removeEventListener("pointerup", endStroke);
      canvas.removeEventListener("pointercancel", endStroke);
      canvas.removeEventListener("lostpointercapture", endStroke);
      pointsBufferRef.current = [];
      isLoopRunningRef.current = false;
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    };
  }, [drawAreaRef]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-lenis-prevent={drawingEnabled || undefined}
        className={`banner-paint-canvas absolute inset-0 w-full h-full z-0${drawingEnabled ? " is-drawing" : ""}`}
      />
      <button
        type="button"
        className="banner-paint-toggle"
        aria-pressed={drawingEnabled}
          onClick={() => {
            const nextEnabled = !drawingEnabledRef.current;
            drawingEnabledRef.current = nextEnabled;
            setDrawingEnabled(nextEnabled);
          }}
      >
        <span className="banner-paint-label">
          <span>{drawingEnabled ? t.finish : t.start}</span>
        </span>
        <span className="banner-paint-mark" aria-hidden="true">{drawingEnabled ? "↓" : "↗"}</span>
      </button>
    </>
  );
}
