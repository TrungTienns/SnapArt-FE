import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function MeetStudio() {
  return (
    <section id="meet-studio" className="studio-closing" data-scroll-snap aria-labelledby="meet-studio-title">
      <div className="studio-spread">
        <figure className="studio-print">
          <div className="studio-print-image">
            <Image src="/assets/images/gallery/shared-table.jpg" alt="The shared worktable at SnapArt Studio" fill sizes="(max-width: 700px) 85vw, (max-width: 1360px) 45vw, 600px" />
          </div>
          <figcaption className="font-pencil">SnapArt Studio, Saigon</figcaption>
        </figure>
        <div className="studio-invitation">
          <p className="art-kicker">Leave a little room for making.</p>
          <h2 id="meet-studio-title">Your next <span className="font-pencil">happy accident.</span></h2>
          <Link className="studio-closing-link" href="/about">
            Meet your studio <ArrowUpRight size={22} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
