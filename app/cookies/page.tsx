import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata: Metadata = { title: "Cookies & site preferences | SnapArt" };

export default function CookiesPage() {
  return (
    <MainLayout className="mx-auto w-full max-w-3xl px-6 pt-32 pb-20">
      <h1 className="text-5xl">Cookies & <em className="font-pencil">site preferences.</em></h1>
      <div className="mt-8 grid gap-5">
        <p>When you accept the homepage notice, SnapArt remembers your choice in this browser. The opening animation plays once per tab session.</p>
        <p>When you send a workshop request, this tab keeps a temporary request key so you can retry if the connection drops. The key is cleared when the studio acknowledges your request.</p>
        <p>Studio administrators use a session cookie to manage bookings. Guests can book directly without an account.</p>
        <p>You can reset these preferences by clearing site data for SnapArt in your browser settings.</p>
      </div>
    </MainLayout>
  );
}
