"use client";

import Image from "next/image";
import Link from "next/link";
import { galleryPhotos } from "@/constants/gallery";
import { useMessages } from "@/locales";

export function GalleryArchive() {
  const { galleryPage: t } = useMessages();

  return (
    <>
      <header className="snap-gallery-archive-heading">
        <Link href="/#gallery" className="snap-gallery-back">{t.backToAlbum}</Link>
        <p className="art-kicker">{t.kicker}</p>
        <h1>{t.title} <span className="font-pencil">{t.titleNote}</span></h1>
        <p className="snap-gallery-archive-intro">{t.intro}</p>
      </header>
      <div className="snap-gallery-archive-label">
        <span>{galleryPhotos.length} {t.photographsLabel}</span>
        <span>{t.creditsSource}</span>
      </div>
      <ul className="snap-gallery-archive-grid">
        {galleryPhotos.map((photo) => (
          <li key={photo.id}>
            <figure className="snap-gallery-archive-print">
              <div className="snap-gallery-archive-image">
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 960px) 44vw, 30vw"
                  placeholder={typeof photo.image === "string" ? "empty" : "blur"}
                />
              </div>
              <figcaption>
                <p className="font-pencil">{photo.title}</p>
                {photo.credit && <a href={photo.credit.url} target="_blank" rel="noopener noreferrer">{photo.credit.name} / Pexels</a>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
