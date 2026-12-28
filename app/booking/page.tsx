import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";
import { BookingMasthead } from "@/components/workshops/BookingMasthead";
import { BookingRequestForm } from "@/components/workshops/BookingRequestForm";
import "./workshops.css";

export const metadata: Metadata = {
  title: "Book a Painting Workshop | SnapArt",
  description: "Choose a painting workshop and tell SnapArt when you’d like to visit the studio in Saigon.",
};

export default function BookingPage() {
  return (
    <MainLayout className="workshop-page">
      <div className="workshop-shell">
        <BookingMasthead />
        <BookingRequestForm />
      </div>
    </MainLayout>
  );
}
