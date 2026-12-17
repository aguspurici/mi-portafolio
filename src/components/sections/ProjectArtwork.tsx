const tones: Record<string, string> = {
  'library-management': 'from-[#112767] via-[#2456cb] to-[#759eff]',
  'lumen-sal': 'from-[#823d31] to-[#eda479]',
  'toma-nota': 'from-[#43348b] to-[#af98ff]',
  kailua: 'from-[#064458] to-[#28adab]',
};

export function ProjectArtwork({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 bg-linear-to-tr ${tones[id] ?? tones['library-management']}`}>
      <svg viewBox="0 0 400 230" className="size-full" fill="none">
        {id === 'lumen-sal' ? (
          <g stroke="#ffe5c1" strokeWidth="2">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M${106+i*7} 210v-90a${94-i*7} ${94-i*7} 0 0 1 ${188-i*14} 0v90`} />
            ))}
            <circle cx="200" cy="121" r="27" fill="#ffe5c1" />
            <path d="M155 166h90m-90 10h90m-90 10h90m-90 10h90m-90 10h90" />
          </g>
        ) : id === 'toma-nota' ? (
          <g className="drop-shadow-xl">
            <rect x="133" y="47" width="134" height="144" rx="14" fill="#402d86" transform="rotate(-18 200 119)" />
            <rect x="133" y="43" width="134" height="144" rx="14" fill="#c6b8ff" transform="rotate(-6 200 115)" />
            <g transform="rotate(9 200 115)">
              <path fill="#ffeb92" d="M147 36h106q14 0 14 14v92l-42 42h-78q-14 0-14-14V50q0-14 14-14" />
              <path fill="#e7ac44" d="M225 184v-30q0-12 12-12h30z" />
              <path stroke="#493982" strokeWidth="7" strokeLinecap="round" d="M159 76h78m-78 22h62m-62 22h39" />
            </g>
          </g>
        ) : id === 'kailua' ? (
          <>
            <circle cx="200" cy="105" r="71" fill="#ffd596" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} transform={`translate(0 ${i*9})`} fill="#086277" stroke="#83e5db" strokeWidth="2"
                d="M-20 134 Q40 102 95 130 T207 130 T319 130 T431 130 V260 H-20Z" />
            ))}
          </>
        ) : (
          <>
            <g stroke="white" opacity=".17" transform="rotate(-24 200 115)">
              {Array.from({ length: 12 }, (_, i) => (
                <ellipse key={i} cx="200" cy="115" rx={142+i*15} ry={62+i*8} />
              ))}
            </g>
            <g className="drop-shadow-xl">
              {['#112e86','#47cbd9','#86b8ff'].map((color,i) => (
                <g key={color} transform={`translate(${i===1 ? -10 : 6} ${43-i*37})`}>
                  <path fill="#122660" d="M89 99l116-48 98 40v27l-116 49-98-41z" />
                  <path fill="#eef6ff" d="M187 141l113-48v22l-113 48z" />
                  <path fill={color} d="M89 99l98 41v25l-98-41z" />
                  <path fill={color} d="M89 99l116-48 98 40-116 50z" />
                  <path stroke="#fff" opacity=".65" strokeWidth="2" d="M109 107l116-48M89 99l98 42 116-50" />
                  <path fill="#ffd28a" d="M240 127l21-9v29l-11-4-10 12z" />
                </g>
              ))}
              <path stroke="#173f99" strokeWidth="5" strokeLinecap="round" d="M179 66l44-18m-24 22 28-12" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
