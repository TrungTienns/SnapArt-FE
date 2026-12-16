"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { acceptNotice, hasAcceptedNotice, rememberIntro, shouldShowIntro } from "@/lib/home-preferences";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { AboutUs } from "@/components/home/AboutUs";
import { HeroBanner } from "@/components/home/HeroBanner";
import { HomeIntro, type HomeIntroPhase } from "@/components/home/HomeIntro";
import { StoryReel } from "@/components/home/StoryReel";
import { ArtWall } from "@/components/home/ArtWall";
import { Gallery } from "@/components/home/Gallery";
import { MeetStudio } from "@/components/home/MeetStudio";
import { useMessages } from "@/locales";

const subscribe = () => () => {};
const serverSnapshot = () => false;

export default function Home() {
  const { cookie } = useMessages();
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [introPhase, setIntroPhase] = useState<HomeIntroPhase>("painting");

  const introEnabled = useSyncExternalStore(subscribe, shouldShowIntro, serverSnapshot);
  const previouslyAccepted = useSyncExternalStore(subscribe, hasAcceptedNotice, serverSnapshot);
  const showIntro = introEnabled && introPhase !== "done";
  const changePhase = useCallback((phase: HomeIntroPhase) => {
    if (phase === "done") rememberIntro();
    setIntroPhase(phase);
  }, []);

  return (
    <>
      {showIntro && <HomeIntro phase={introPhase} onPhaseChange={changePhase} />}
      <div
        className="relative min-h-svh w-full bg-[#f6f6f6] text-[#411f15] overflow-x-clip flex flex-col justify-between select-none"
        inert={showIntro}
        data-intro-pending={(showIntro && introPhase === "painting") || undefined}
      >
        <MainLayout>
          <HeroBanner />
          <AboutUs />
          <Gallery/>
          <ArtWall />

          {/* ── Story Reel: Inspirational origin video section ── */}
          <StoryReel />
          <MeetStudio />

          {/* Cookie Banner */}
          {!cookieAccepted && !previouslyAccepted && (
            <aside
              aria-label="Cookie consent banner"
              className="site-cookie-banner fixed bottom-4 right-4 md:bottom-6 md:right-8 z-50 flex items-center rounded-full bg-[#f2b8cb] text-[#411f15] border border-[#411f15]/20 shadow-lg px-4 py-2 text-[11px] md:text-xs font-bold gap-3 animate-cookie-in focus-within:ring-2 focus-within:ring-[#411f15] focus-within:ring-offset-2"
            >
              <span>
                {cookie.text}{" "}
                <Link href="/cookies" className="underline underline-offset-2 hover:opacity-75">
                  {cookie.readMore}
                </Link>
              </span>
              <button
                type="button"
                onClick={() => { acceptNotice(); setCookieAccepted(true); }}
                className="bg-[#000000] text-white hover:bg-[#411f15] transition-colors rounded-full px-3 py-1 font-extrabold uppercase text-[10px] tracking-wider cursor-pointer"
              >
                {cookie.accept}
              </button>
            </aside>
          )}
        </MainLayout>
      </div>
    </>
  );
}
