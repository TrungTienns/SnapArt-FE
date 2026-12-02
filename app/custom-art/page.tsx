import type { Metadata } from "next";
import { MainLayout } from "@/components/layout/MainLayout";

export const metadata: Metadata = { title: "Custom art | SnapArt" };

export default function CustomArtPage() {
  return (
    <MainLayout className="mx-auto w-full max-w-3xl px-6 pt-32 pb-20">
      <h1 className="text-5xl sm:text-7xl">A piece of <em className="font-pencil">your own.</em></h1>
      <p className="my-8 max-w-prose">Tell us who it’s for, where it will live, and the colours you have in mind. Send a photo or a sketch if you have one.</p>
      <a className="inline-block border-b py-3 font-semibold" href="mailto:snaparthcm@gmail.com?subject=Custom%20art%20enquiry">Email the studio ↗</a>
      <p className="mt-4"><a className="underline" href="https://www.instagram.com/snapart.studio/">Message @snapart.studio</a></p>
    </MainLayout>
  );
}
