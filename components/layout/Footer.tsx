"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DaisyIcon } from "@/components/common/DaisyIcon";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();
const getServerYear = () => null;

export function Footer() {
  const year = useSyncExternalStore(subscribe, getYear, getServerYear);
  return (
    <footer className="site-footer" aria-label="SnapArt footer">
      <div className="site-footer-main">
        <div>
          <Link href="/" className="site-footer-signature" aria-label="SnapArt home">
            Snap<span className="font-pencil">Art</span>
            <DaisyIcon className="site-footer-daisy" />
          </Link>
          <p className="site-footer-location">SnapArt Studio · Saigon</p>
        </div>
        <nav className="site-footer-nav" aria-label="Footer navigation">
          <Link href="/workshops">Workshops</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/about">Our studio</Link>
        </nav>
        <Link className="site-footer-book" href="/booking">
          Come paint with us <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
      </div>
      <div className="site-footer-bottom">
        <span>© {year} SnapArt</span>
        <span className="font-pencil">In love with paint.</span>
      </div>
    </footer>
  );
}
