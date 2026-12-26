"use client";

import { useMessages } from "@/locales";

export function CustomArtHeading() {
  const { customArtPage: t } = useMessages();

  return (
    <section className="custom-art-heading" aria-labelledby="custom-art-title">
      <p className="custom-art-kicker">{t.kicker}</p>
      <h1 id="custom-art-title">{t.title}</h1>
    </section>
  );
}
