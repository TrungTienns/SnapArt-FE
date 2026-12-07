"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMessages } from "@/locales";

export function MeetStudio() {
  const { meetStudio: t } = useMessages();

  return (
    <section id="meet-studio" className="studio-closing" data-scroll-snap aria-labelledby="meet-studio-title">
      <div className="studio-spread">
        <figure className="studio-print">
          <div className="studio-print-image">
            <Image src="/assets/images/gallery/shared-table.jpg" alt={t.imageAlt} fill sizes="(max-width: 700px) 85vw, (max-width: 1360px) 45vw, 600px" />
          </div>
          <figcaption className="font-pencil">{t.caption}</figcaption>
        </figure>
        <div className="studio-invitation">
          <p className="art-kicker">{t.kicker}</p>
          <h2 id="meet-studio-title">{t.titleLine1} <span className="font-pencil">{t.titleLine2}</span></h2>
          <Link className="studio-closing-link" href="/about">
            {t.cta} <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
