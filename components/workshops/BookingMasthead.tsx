"use client";

import { useMessages } from "@/locales";

export function BookingMasthead() {
  const { bookingPage: t } = useMessages();

  return (
    <header className="workshop-masthead">
      <h1>{t.titleLead} <span className="font-pencil">{t.titleEmphasis}</span></h1>
      <div className="workshop-masthead-note">
        <p className="workshop-location">{t.location} <span aria-hidden="true">·</span> {t.city}</p>
        <p>{t.intro}</p>
      </div>
    </header>
  );
}
