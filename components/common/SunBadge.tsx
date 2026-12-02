"use client";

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
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="size-[72%] overflow-visible motion-safe:transition-transform motion-safe:group-hover:scale-105"
          fill="#fae9ce" stroke="#35241e" strokeWidth="2.6" strokeLinejoin="round"
          style={{ rotate: spinDirection === "reverse" ? "19deg" : "-7deg" }}
        >
          {/* Broad side petals and folded tips give the bloom an oblique silhouette. */}
          <path d="M56 59 C46 44 28 21 31 12 Q32 6 38 9 C48 14 56 39 59 55 Z" />
          <path d="M58 56 C55 37 55 12 63 5 Q69 1 72 8 C76 20 66 45 62 56 Z" />
          <path d="M62 57 C76 34 94 17 104 20 Q111 24 103 34 C93 44 76 53 65 60 Z" />
          <path d="M64 60 C84 53 99 53 104 59 Q109 67 100 68 C88 69 74 65 64 64 Z" />
          <path d="M62 64 C81 65 104 77 107 88 Q108 95 99 93 C85 91 69 76 60 68 Z" />
          <path d="M58 66 C70 85 75 106 69 112 Q62 118 57 105 C53 94 54 77 54 68 Z" />
          <path d="M53 66 C48 85 36 108 26 107 Q19 106 23 94 C28 80 42 69 50 63 Z" />
          <path d="M51 61 C38 68 15 74 9 66 Q4 58 17 55 C29 51 43 55 52 57 Z" />
          <path d="M52 58 C33 54 10 41 12 31 Q14 24 23 27 C35 31 47 46 55 55 Z" />
          {/* Taper the ink at the three bends where the brush changes direction. */}
          <path fill="#35241e" stroke="none"
            d="M103 34Q96 44 77 51Q94 42 103 31Z M23 94Q27 79 44 68Q29 82 23 99Z M36 10Q46 14 52 38Q45 19 36 10Z" />
          <path fill="#e9a32e" d="M49 55 Q53 49 60 51 C67 51 69 59 65 65 Q60 72 52 68 C47 66 46 60 49 55Z" />
        </svg>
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
