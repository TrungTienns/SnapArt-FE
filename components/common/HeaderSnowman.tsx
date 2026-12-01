"use client";

import { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

export function HeaderSnowman() {
  const container = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const header = element.closest("header");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let animation: AnimationItem | undefined;

    const syncPlayback = () => {
      if (!animation) return;
      if (motion.matches) animation.goToAndStop(0, true);
      else if (document.hidden || header?.inert) animation.pause();
      else animation.play();
    };

    void import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (disposed) return;
      animation = lottie.loadAnimation({
        container: element,
        renderer: "svg",
        loop: true,
        autoplay: false,
        path: "/assets/animations/Snowman.json",
      });
      animation.addEventListener("DOMLoaded", syncPlayback);
      syncPlayback();
    }).catch(() => {
      // The logo and navigation remain usable if the decorative animation fails.
    });

    // A fixed header remains inside the viewport even after it fades out.
    const headerObserver = new MutationObserver(syncPlayback);
    if (header) headerObserver.observe(header, { attributes: true, attributeFilter: ["inert"] });
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      disposed = true;
      headerObserver.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      animation?.destroy();
    };
  }, []);

  return (
    <span
      ref={container}
      className="header-snowman inline-block w-[54px] h-[54px] shrink-0 pointer-events-none max-w-[54px] max-h-[54px] overflow-hidden"
      aria-hidden="true"
    />
  );
}
