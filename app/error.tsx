"use client";

import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <MainLayout className="mx-auto flex w-full max-w-2xl flex-col items-start justify-center gap-5 px-6 pt-36 pb-24 text-[var(--color-text-primary)]">
      <p className="art-kicker">SnapArt Studio</p>
      <h1 className="font-serif text-4xl tracking-tight sm:text-5xl">
        A small <span className="font-pencil text-[var(--color-wordmark-r)]">spilled</span> brushstroke.
      </h1>
      <p className="max-w-md text-base leading-relaxed opacity-85">
        Something unexpected happened while loading this page. You can try again or return to the homepage.
      </p>
      <div className="mt-2 flex flex-wrap gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-[var(--color-text-primary)] px-6 py-2.5 text-xs font-extrabold tracking-widest text-[var(--color-text-tertiary)] uppercase transition-opacity hover:opacity-90"
        >
          Try again ↻
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center border-b border-current px-1 py-2 text-xs font-bold tracking-wider uppercase hover:text-[var(--color-wordmark-r)]"
        >
          Back to home
        </Link>
      </div>
    </MainLayout>
  );
}
