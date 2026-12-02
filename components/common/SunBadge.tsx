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
          className="size-[72%] overflow-visible drop-shadow-[2px_3px_0_#e69bb4] motion-safe:transition-transform motion-safe:group-hover:scale-105"
          fill="#fff5dc" stroke="#512d27" strokeWidth="2.35" strokeLinejoin="round"
          style={{ rotate: spinDirection === "reverse" ? "19deg" : "-7deg" }}
        >
          <path d="M54 52 C44 37 36 8 47 5 C57 1 62 27 61 49 Z" />
          <path d="M60 50 C58 27 66 1 77 6 C88 12 73 40 67 52 Z" />
          <path d="M66 52 C77 30 98 12 104 22 C111 33 85 51 69 57 Z" />
          <path d="M69 56 C91 43 116 36 117 49 C120 61 88 65 70 63 Z" />
          <path d="M70 63 C94 62 119 71 111 83 C104 93 79 77 66 69 Z" />
          <path d="M66 69 C85 79 102 103 92 109 C82 115 66 87 61 71 Z" />
          <path d="M61 71 C73 96 72 116 62 117 C49 117 54 88 55 70 Z" />
          <path d="M55 69 C51 88 36 116 25 108 C16 101 38 77 49 66 Z" />
          <path d="M49 66 C32 82 9 92 5 81 C1 69 30 61 48 60 Z" />
          <path d="M48 60 C27 63 1 52 4 42 C8 30 34 43 50 54 Z" />
          <path d="M51 55 C29 43 12 23 20 15 C30 6 50 32 56 51 Z" />
          <path fill="none" stroke="#c28d73" strokeWidth="1.4" strokeLinecap="round"
            d="M51 17q0 9 4 20 M93 29l-13 14 M98 77l-16-6 M60 102l-1-15 M19 75l14-6 M28 24l10 13" />
          <path fill="#efb238" d="M43 56 C45 45 56 41 66 45 C78 48 81 60 75 69 C69 79 54 80 46 71 C42 67 40 62 43 56Z" />
          <path fill="none" stroke="#915222" strokeWidth="2.2" strokeLinecap="round"
            d="M50 55l2-2 M59 51l1-1 M57 62l2-2 M68 56l1 1 M48 63l1 2 M65 68l2-1 M55 71l1-1" />
        </svg>
      </div>

      {/* Rotating Circular Text Ribbon */}
      <svg
        viewBox="0 0 160 160"
        className={`absolute inset-0 w-full h-full pointer-events-none motion-reduce:animate-none ${
          spinDirection === "reverse" ? "animate-[spin_18s_linear_infinite_reverse]" : "animate-[spin_18s_linear_infinite]"
        }`}
      >
        <defs>
          <path
            id={textPathId}
            d="M 80, 80 m -62, 0 a 62,62 0 1,1 124,0 a 62,62 0 1,1 -124,0"
          />
        </defs>
        <text
          className="text-[13px] font-black uppercase tracking-[0.28em] fill-[#411f15]"
        >
          <textPath href={`#${textPathId}`} startOffset="50%" textAnchor="middle">
            {text} • {text} •
          </textPath>
        </text>
      </svg>
    </div>
  );
}
