"use client";

import { useEffect, useRef, useState } from "react";
import { useMessages } from "@/locales";
import { Play, Pause } from "lucide-react";

interface StoryReelProps {
  src?: string;
  poster?: string;
  captionsSrc?: string;
  isDemo?: boolean;
}

function getFilmSrc(requestedSrc?: string) {
  if (requestedSrc) return requestedSrc;
  return window.matchMedia("(max-width: 900px)").matches
    ? "/assets/videos/snapart-studio-demo-720p.mp4"
    : "/assets/videos/snapart-studio-demo-4k.mp4";
}

function loadFilm(video: HTMLVideoElement, requestedSrc?: string) {
  const src = getFilmSrc(requestedSrc);
  if (video.getAttribute("src") === src) return;
  video.src = src;
  video.load();
}

export function StoryReel({
  src,
  poster = "/assets/videos/snapart-studio-demo-poster.jpg",
  captionsSrc,
  isDemo = true,
}: StoryReelProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const t = useMessages().storyReel;

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const viewport = window.matchMedia("(max-width: 900px)");
    // Warm the film near the viewport instead of requesting the 4K asset on arrival.
    const preloadObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || reducedMotion.matches || document.hidden) return;
      loadFilm(video, src);
      preloadObserver.disconnect();
    }, { rootMargin: "600px 0px" });
    preloadObserver.observe(section);
    const playIfAllowed = () => {
      if (!inViewRef.current || userPausedRef.current || reducedMotion.matches || document.hidden) return;
      loadFilm(video, src);
      void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
      if (entry.isIntersecting) {
        section.classList.add("is-visible");
        playIfAllowed();
      } else video.pause();
    }, { threshold: 0.25 });
    const syncPlayback = () => {
      if (document.hidden || reducedMotion.matches) video.pause();
      else playIfAllowed();
    };
    const syncRendition = () => {
      if (src || !video.getAttribute("src")) return;
      const currentTime = video.currentTime;
      const wasPlaying = !video.paused;
      loadFilm(video);
      if (Number.isFinite(currentTime)) video.currentTime = currentTime;
      if (wasPlaying) void video.play().catch(() => {});
    };
    observer.observe(section);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);
    viewport.addEventListener("change", syncRendition);
    return () => {
      observer.disconnect();
      preloadObserver.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
      viewport.removeEventListener("change", syncRendition);
      video.pause();
    };
  }, [src]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video || hasError) return;
    if (!video.paused) {
      userPausedRef.current = true;
      video.pause();
    } else {
      userPausedRef.current = false;
      loadFilm(video, src);
      try { await video.play(); } catch { /* Keep the poster when playback is unavailable. */ }
    }
  };

  return (
    <section ref={sectionRef} id="story-reel" data-scroll-snap aria-label={t.filmTitle} className="sr-section sr-cinema">
      <div className="sr-video-wrap">
        <video
          key={src}
          id="snapart-story-film"
          ref={videoRef}
          className={`sr-video${isReady && !hasError ? " is-ready" : ""}`}
          poster={poster}
          aria-label={isDemo ? t.demoTitle : t.filmTitle}
          playsInline loop muted preload="metadata" width={3840} height={2160}
          onLoadStart={() => { setHasError(false); setIsReady(false); }}
          onLoadedData={() => setIsReady(true)}
          onCanPlay={() => setIsReady(true)}
          onPlaying={() => { setIsReady(true); setIsPlaying(true); }}
          onPause={() => setIsPlaying(false)}
          onError={() => { setHasError(true); setIsPlaying(false); }}
        >
          {captionsSrc && <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />}
          {t.unsupported}
        </video>
      </div>
      <div className="sr-editorial-shade" aria-hidden="true" />
      <div className="sr-film-caption">
        <h2 className="sr-film-caption-title"><span className="font-pencil">{t.filmCaptionTitle}</span></h2>
        <p className="sr-film-caption-note font-pencil">{t.filmCaptionNote}</p>
      </div>
      <button
        type="button"
        className="sr-film-surface"
        aria-label={isPlaying ? t.ctaPause : t.cta}
        aria-controls="snapart-story-film"
        onClick={() => void togglePlayback()}
        disabled={hasError}
      >
        <span className="sr-mobile-playback" aria-hidden="true">
          {isPlaying ? <Pause size={18} strokeWidth={1.5} /> : <Play size={18} strokeWidth={1.5} />}
        </span>
      </button>
      {isDemo && <p className="sr-only">{t.demoLabel}</p>}
      {hasError && <p className="sr-cinema-error" role="status">{t.error}</p>}
    </section>
  );
}
