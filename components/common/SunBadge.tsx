"use client";

import { DaisyIcon } from "@/components/common/DaisyIcon";

interface SunBadgeProps {
  text: string;
  className?: string;
  spinDirection?: "normal" | "reverse";
}

export function SunBadge({ text, className = "", spinDirection = "normal" }: SunBadgeProps) {
  const textPathId = `circle-text-${text.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <div className={`relative flex items-center justify-center cursor-pointer select-none group ${className}`}>
      <div className="flex size-28 items-center justify-center md:size-36">
        <DaisyIcon className={`size-[72%] overflow-visible motion-safe:transition-transform motion-safe:group-hover:scale-105 ${spinDirection === "reverse" ? "rotate-[19deg]" : "-rotate-[7deg]"}`} />
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 160 160"
        className={`absolute inset-0 w-full h-full pointer-events-none motion-reduce:animate-none group-hover:[animation-play-state:paused] ${
          spinDirection === "normal" ? "animate-[spin_36s_linear_infinite]" : ""
        }`}
      >
        <defs>
          <path
            id={textPathId}
            d="M15 85 C11 52 38 22 72 20 S136 38 145 74"
          />
          <clipPath id={textPathId + "-arrow"}>
            <rect y="52" width="160" height="108" />
          </clipPath>
        </defs>
        <text
          className="font-pencil fill-[#411f15]" fontSize="23" letterSpacing="0.6"
        >
          <textPath href={`#${textPathId}`} startOffset="50%" textAnchor="middle">
            {text}
          </textPath>
        </text>
        <g clipPath={spinDirection === "reverse" ? "url(#" + textPathId + "-arrow)" : undefined}>
          <g className={spinDirection === "reverse" ? "origin-center motion-safe:animate-[spin_36s_linear_infinite] group-hover:[animation-play-state:paused]" : undefined} fill="none" stroke="#a23d64" strokeLinecap="round">
            <path d="M143 85 C142 116 121 142 94 145 C81 147 70 147 63 144" strokeWidth="1.7" />
            <path d="M116 138 Q105 145 89 148 M18 91 Q17 108 29 121" strokeWidth="1" />
            <path d="M67 140 L60 144 L66 149" strokeWidth="1.8" />
          </g>
        </g>
      </svg>
    </div>
  );
}
