import { HomeClientChrome } from "@/components/home/HomeClientChrome";
import { MainLayout } from "@/components/layout/MainLayout";
import { AboutUs } from "@/components/home/AboutUs";
import { HeroBanner } from "@/components/home/HeroBanner";
import { StoryReel } from "@/components/home/StoryReel";
import { ArtWall } from "@/components/home/ArtWall";
import { Gallery } from "@/components/home/Gallery";
import { MeetStudio } from "@/components/home/MeetStudio";

export default function Home() {
  return <HomeClientChrome><MainLayout>
          <HeroBanner />
          <AboutUs />
          <Gallery/>
          <ArtWall />

          {/* ── Story Reel: Inspirational origin video section ── */}
          <StoryReel />
          <MeetStudio />

        </MainLayout></HomeClientChrome>;
}
