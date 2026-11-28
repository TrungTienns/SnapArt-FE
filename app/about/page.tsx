import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { en } from "@/locales";
import studio from "@/public/assets/images/snapart1.jpg";
import lounge from "@/public/assets/images/snapart2.jpg";
import making from "@/public/assets/images/snapart3.jpeg";
import { AboutReveal } from "./AboutReveal";
import "./about.css";

const copy = en.aboutPage;

export const metadata: Metadata = {
  title: "Our Studio & Our Story | SnapArt",
  description: copy.intro,
  openGraph: {
    title: "A little paint. A place to belong. | SnapArt",
    description: copy.intro,
    url: "/about",
    images: [{ url: "/assets/images/snapart1.jpg", width: 1920, height: 2560, alt: copy.photos.studio }],
  },
};

export default function AboutPage() {
  return (
    <MainLayout className="about-editorial-page">
      <AboutReveal>
        <section className="about-editorial-hero" aria-labelledby="about-title">
          <div className="about-editorial-masthead">
            <p>{copy.eyebrow}</p>
            <p>{copy.location}</p>
          </div>
          <div className="about-editorial-hero-grid">
            <div className="about-editorial-hero-copy">
              <h1 id="about-title" className="about-editorial-title">
                {copy.title}<span className="font-pencil">{copy.titleNote}</span>
              </h1>
              <p className="about-editorial-intro">{copy.intro}</p>
              <a className="about-editorial-text-link" href="#inside-snapart">{copy.explore}</a>
              <div className="about-editorial-small-print">
                <span>{copy.welcomeLabel}</span>
                <p>{copy.welcome}</p>
              </div>
            </div>
            <div className="about-editorial-collage">
              <div className="about-editorial-pink-paper" aria-hidden="true" />
              <figure className="about-editorial-studio-print">
                <Image src={studio} alt={copy.photos.studio} sizes="(max-width: 700px) 72vw, (max-width: 1100px) 40vw, 480px" loading="eager" fetchPriority="high" placeholder="blur" />
                <figcaption className="font-pencil">{copy.photos.studioCaption}</figcaption>
              </figure>
              <figure className="about-editorial-lounge-print">
                <Image src={lounge} alt={copy.photos.lounge} sizes="(max-width: 700px) 32vw, 200px" placeholder="blur" />
                <figcaption className="font-pencil">{copy.photos.loungeCaption}</figcaption>
              </figure>
              <Image className="about-editorial-sun" src="/assets/icons/sun-character.svg" width={84} height={84} alt="" />
              <span className="about-editorial-margin-note font-pencil" aria-hidden="true">{copy.marginNote}</span>
            </div>
          </div>
        </section>

        <section id="inside-snapart" className="about-editorial-beginning" aria-labelledby="beginning-title">
          <figure className="about-editorial-making-print" data-about-reveal>
            <Image src={making} alt={copy.photos.making} sizes="(max-width: 700px) 82vw, (max-width: 1100px) 38vw, 460px" placeholder="blur" />
            <figcaption><span className="about-editorial-label">{copy.photos.makingLabel}</span><span className="font-pencil">{copy.photos.makingCaption}</span></figcaption>
          </figure>
          <div className="about-editorial-beginning-copy" data-about-reveal>
            <p className="about-editorial-label">{copy.beginning.eyebrow}</p>
            <h2 id="beginning-title">{copy.beginning.title}<span className="font-pencil">{copy.beginning.titleNote}</span></h2>
            <p>{copy.beginning.body}</p>
            <p>{copy.beginning.followUp}</p>
            <p className="about-editorial-pencil-note font-pencil">{copy.beginning.note}</p>
          </div>
        </section>

        <section className="about-editorial-practice" aria-labelledby="practice-title">
          <div className="about-editorial-practice-heading" data-about-reveal>
            <p className="about-editorial-label">{copy.practice.eyebrow}</p>
            <h2 id="practice-title">{copy.practice.title}<span className="font-pencil">{copy.practice.titleNote}</span></h2>
            <p className="about-editorial-practice-intro">{copy.practice.intro}</p>
          </div>
          <div className="about-editorial-activities">
            {copy.practice.activities.map((activity) => (
              <article className="about-editorial-activity" key={activity.title} data-about-reveal>
                <div className="about-editorial-activity-heading">
                  <h3>{activity.title}</h3>
                  <span className="font-pencil">{activity.note}</span>
                </div>
                <p>{activity.body}</p>
                {activity.href && <Link className="about-editorial-text-link" href={activity.href}>{activity.link}</Link>}
              </article>
            ))}
          </div>
        </section>

        <section className="about-editorial-next-chapter" aria-labelledby="next-chapter-title">
          <div className="about-editorial-next-copy" data-about-reveal>
            <p className="about-editorial-label">{copy.next.eyebrow}</p>
            <h2 id="next-chapter-title">{copy.next.title}</h2>
            <p>{copy.next.body}</p>
            <Link className="about-editorial-text-link" href="/gallery">{copy.next.gallery}</Link>
          </div>
          <div className="about-editorial-invitation" data-about-reveal>
            <Image src="/assets/icons/flower-daisy.svg" width={58} height={58} alt="" />
            <p className="font-pencil">{copy.next.invitation}</p>
            <Link href="/booking" className="about-editorial-booking-link">{copy.next.booking}</Link>
            <span className="about-editorial-booking-note">{copy.next.bookingNote}</span>
          </div>
        </section>
      </AboutReveal>
    </MainLayout>
  );
}
