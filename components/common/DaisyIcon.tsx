export function DaisyIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={className}
      fill="#fae9ce" stroke="#35241e" strokeWidth="2.6" strokeLinejoin="round"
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
  );
}
