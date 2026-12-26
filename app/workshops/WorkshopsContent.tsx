"use client";

import Image from "next/image";
import Link from "next/link";
import { galleryPhotos } from "@/constants/gallery";
import { useMessages } from "@/locales";

const mediumSizes: Record<string, string> = {
  "first-mark": "(max-width: 700px) 90vw, 48vw",
  "colour-notes": "(max-width: 700px) 90vw, 36vw",
  "painted-pottery": "(max-width: 700px) 78vw, 28vw",
};

export function WorkshopsContent() {
  const { workshopsPage: t } = useMessages();
  const mediums = t.mediums.map((medium) => ({
    ...medium,
    sizes: mediumSizes[medium.photoId] ?? "(max-width: 700px) 90vw, 36vw",
    photo: galleryPhotos.find(({ id }) => id === medium.photoId),
  }));

  return (
    <>
      <section className="workshop-studio-hero" aria-labelledby="workshop-studio-title">
        <Image
          className="workshop-studio-cover"
          src="/assets/images/workshop-studio-cover.webp"
          alt={t.heroAlt}
          fill
          sizes="100vw"
          priority
        />
        <div className="workshop-studio-intro">
          <p className="art-kicker">{t.location}</p>
          <h1 id="workshop-studio-title">{t.title}</h1>
          <p className="workshop-studio-handwriting font-pencil">{t.handwriting}</p>
          <a className="workshop-studio-explore" href="#workshop-mediums">
            {t.exploreCta} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section className="workshop-studio-mediums" id="workshop-mediums" aria-labelledby="workshop-mediums-title">
        <h2 id="workshop-mediums-title">{t.mediumsTitleLead} <em className="font-pencil">{t.mediumsTitleEmphasis}</em></h2>
        <ul className="workshop-studio-prints">
          {mediums.map(({ photoId, photo, title, description, sizes }) => (
            <li key={photoId} className="workshop-studio-print" data-medium={photoId}>
              {photo && (
                <div className="workshop-studio-sample">
                  <Image src={photo.image} alt={photo.alt} fill sizes={sizes} placeholder={typeof photo.image === "string" ? "empty" : "blur"} />
                </div>
              )}
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <details className="workshop-studio-credits">
          <summary>{t.photoCredits}</summary>
          <ul>
            {mediums.map(({ photoId, photo }) => photo?.credit && (
              <li key={photoId}><a href={photo.credit.url} target="_blank" rel="noopener noreferrer">{photo.credit.name} / Pexels</a></li>
            ))}
          </ul>
        </details>
      </section>

      <section className="workshop-studio-reserve" aria-labelledby="workshop-reserve-title">
        <div className="workshop-studio-ticket">
          <div className="workshop-studio-ticket-copy">
            <h2 id="workshop-reserve-title">{t.reserveLead} <em className="font-pencil">{t.reserveEmphasis}</em></h2>
            <p>{t.reserveNote}</p>
          </div>
          <div className="workshop-studio-palette" aria-hidden="true">
            <Image
              src="/assets/images/workshop-ceramic-palette.webp"
              alt=""
              fill
              sizes="(max-width: 700px) 28vw, (max-width: 1100px) 18vw, 212px"
            />
          </div>
          <Link href="/booking">{t.bookNow} <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </>
  );
}
