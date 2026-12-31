"use client";

import { useEffect, useRef, useState } from "react";

export function usePageTurnTransition(
  step: number,
  receipt: { code?: string } | null,
  onStepChange: (next: number) => void,
) {
  const [isTurning, setIsTurning] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const turn = useRef<Animation | null>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (isTurning || !moveFocus.current) return;
    moveFocus.current = false;
    const target = heading.current;
    target?.focus({ preventScroll: true });
    if (target && (target.getBoundingClientRect().top < 104 || target.getBoundingClientRect().top > window.innerHeight - 80)) {
      target.scrollIntoView({ block: "start" });
    }
  }, [step, receipt, isTurning]);

  useEffect(() => () => {
    turn.current?.cancel();
    turn.current = null;
  }, []);

  async function goTo(next: number, isBlocked: boolean) {
    if (next === step || isBlocked) return;
    if (turn.current) {
      turn.current.cancel();
      turn.current = null;
      setIsTurning(false);
    }
    moveFocus.current = true;

    const sheet = page.current;
    const stage = sheet?.parentElement;
    if (!stage || !sheet.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onStepChange(next);
      return;
    }

    // Keep the outgoing page as a visual layer while React renders the next step beneath it.
    const leaf = sheet.cloneNode(true) as HTMLDivElement;
    leaf.inert = true;
    leaf.setAttribute("aria-hidden", "true");
    leaf.classList.add("workshop-paper-copy");
    leaf.querySelectorAll("[id], [name]").forEach((element) => {
      element.removeAttribute("id");
      element.removeAttribute("name");
    });
    leaf.style.height = `${sheet.offsetHeight}px`;
    stage.style.minHeight = leaf.style.height;
    stage.append(leaf);

    const forward = next > step;
    const point = (x: number, y: number) => `${forward ? x : 100 - x}% ${forward ? y : 100 - y}%`;
    const paperEdge = (diagonal: number) => (
      `polygon(${point(-100, -100)}, ${point(diagonal + 100, -100)}, ${point(-100, diagonal + 100)})`
    );
    const crease = document.createElement("span");
    crease.className = "workshop-paper-crease";
    if (!forward) crease.style.transform = "rotate(180deg)";
    leaf.append(crease);

    const timing: KeyframeAnimationOptions = {
      duration: 650,
      easing: "cubic-bezier(.38, .08, .26, 1)",
      fill: "forwards",
    };
    const animation = leaf.animate([
      { clipPath: paperEdge(200) },
      { clipPath: paperEdge(0) },
    ], timing);
    const lighting = crease.animate([
      { backgroundPosition: "0% 50%" },
      { backgroundPosition: "100% 50%" },
    ], timing);
    turn.current = animation;
    setIsTurning(true);
    onStepChange(next);

    await animation.finished.catch(() => {});
    lighting.cancel();
    leaf.remove();
    stage.style.removeProperty("min-height");
    if (turn.current !== animation) return;
    turn.current = null;
    setIsTurning(false);
  }

  function requestFocus() {
    moveFocus.current = true;
  }

  return {
    isTurning,
    isAnimating: () => Boolean(turn.current),
    heading,
    page,
    goTo,
    requestFocus,
  };
}
