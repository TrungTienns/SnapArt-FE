import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata: Metadata = { title: "Cookies & site preferences | SnapArt", description: "How SnapArt uses browser preferences, session storage and administrator cookies." };

export default function CookiesPage() {
  return (
    <MainLayout className="studio-about-page">
      <p className="art-kicker">SnapArt / Site preferences</p>
      <h1>Cookies & <span className="font-pencil">site preferences.</span></h1>
      <div className="grid gap-5">
        <p>When you accept the homepage notice, SnapArt remembers your choice in this browser. The opening animation plays once per tab session.</p>
        <p>When you send a workshop request, this tab keeps a temporary request key so you can retry if the connection drops. The key is cleared when the studio acknowledges your request.</p>
        <p>Studio administrators use a session cookie to manage bookings. Guests can book directly without an account.</p>
        <p>You can reset these preferences by clearing site data for SnapArt in your browser settings.</p>
      </div>
    </MainLayout>
  );
}
