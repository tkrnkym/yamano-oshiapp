import type { ArtKind } from './feed'

/** タイムラインのサムネイル。写真の代わりの絵で、実在の人物は描かない */
/** square を付けると正方形（中央を切り出す）。パターンDのフィードで使う */
export function Art({ kind, color, label, className = '', square = false }: { kind: ArtKind; color: string; label: string; className?: string; square?: boolean }) {
  const id = `g-${kind}-${color.replace('#', '')}`
  return (
    <svg viewBox={square ? '20 0 120 120' : '0 0 160 120'} className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.85" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      {kind === 'stage' || kind === 'memory' ? (
        <>
          <rect width="160" height="120" fill="#1E1A2B" />
          <path d="M40 0 70 92H10zM120 0l30 92H90z" fill={color} opacity="0.35" />
          <path d="M80 0l22 92H58z" fill="#fff" opacity="0.18" />
          <rect x="20" y="78" width="120" height="8" rx="2" fill={color} opacity="0.8" />
          {[14, 30, 46, 62, 78, 94, 110, 126, 142].map((x, i) => (
            <circle key={x} cx={x} cy={100 + (i % 2) * 6} r="3" fill={i % 3 === 0 ? '#fff' : color} />
          ))}
        </>
      ) : (
        <>
          <rect width="160" height="120" fill={`url(#${id})`} />
          <circle cx="132" cy="18" r="34" fill="#fff" opacity="0.12" />
          <circle cx="20" cy="110" r="28" fill="#fff" opacity="0.1" />
          {kind === 'news' && <path d="M58 34h44v52H58zM66 44h28M66 54h28M66 64h18" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />}
          {kind === 'radio' && (
            <g stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round">
              <rect x="56" y="44" width="48" height="34" rx="6" />
              <path d="M64 44 92 30M70 61h.1M90 61h8" />
            </g>
          )}
          {kind === 'goods' && (
            <g stroke="#fff" strokeWidth="4" fill="none" strokeLinejoin="round">
              <rect x="54" y="30" width="26" height="38" rx="5" />
              <circle cx="96" cy="56" r="14" />
            </g>
          )}
          {kind === 'hotel' && <path d="M50 78V38M50 66h60v12M110 66v-8a8 8 0 0 0-8-8H80v16M64 58a6 6 0 1 0 0-.1" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />}
          {kind === 'outfit' && <path d="M66 30l-14 10 7 12 6-4v38h30V48l6 4 7-12-14-10a10 10 0 0 1-28 0z" stroke="#fff" strokeWidth="4" fill="none" strokeLinejoin="round" />}
          {kind === 'cafe' && (
            <g stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M56 46h40v18a16 16 0 0 1-16 16h-8a16 16 0 0 1-16-16zM96 52h6a7 7 0 0 1 0 14h-6M66 28c-3 4 3 7 0 11M80 28c-3 4 3 7 0 11" />
            </g>
          )}
          {kind === 'magazine' && (
            <g stroke="#fff" strokeWidth="4" fill="none">
              <rect x="60" y="26" width="40" height="54" rx="3" />
              <path d="M66 36h28" strokeLinecap="round" />
            </g>
          )}
        </>
      )}
      <text x={square ? 30 : 12} y={kind === 'stage' || kind === 'memory' ? (square ? 16 : 22) : square ? 108 : 104} fontSize={square ? 8.5 : 12} fontWeight="800" fill="#fff" fontFamily="'M PLUS Rounded 1c', sans-serif">
        {label}
      </text>
    </svg>
  )
}
