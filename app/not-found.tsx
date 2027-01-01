import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";

export default function NotFound() {
  return (
    <MainLayout className="mx-auto flex w-full max-w-2xl flex-col items-start justify-center gap-5 px-6 pt-36 pb-24 text-[var(--color-text-primary)]">
      <p className="art-kicker">404 · SnapArt Studio</p>
      <h1 className="font-serif text-5xl tracking-tight sm:text-6xl">
        This canvas is <span className="font-pencil text-[var(--color-wordmark-r)]">blank.</span>
      </h1>
      <p className="max-w-md text-base leading-relaxed opacity-85">
        The page you’re looking for may have moved or doesn’t exist yet. Let’s take you back to the studio.
      </p>
      <div className="mt-2 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-full bg-[var(--color-text-primary)] px-6 py-2.5 text-xs font-extrabold tracking-widest text-[var(--color-text-tertiary)] uppercase transition-opacity hover:opacity-90"
        >
          Back to home ↗
        </Link>
        <Link
          href="/workshops"
          className="inline-flex min-h-11 items-center border-b border-current px-1 py-2 text-xs font-bold tracking-wider uppercase hover:text-[var(--color-wordmark-r)]"
        >
          Explore workshops
        </Link>
      </div>
    </MainLayout>
  );
}
