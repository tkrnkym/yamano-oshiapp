import type { Kind } from '../data'

/**
 * グッズの絵。資料は写真だが、実在の人物に見える画像を使わないよう
 * 種類ごとの簡単なイラストに置き換える。色は推し色
 */
export function GoodsArt({ kind, color, size = 56 }: { kind: Kind; color: string; size?: number }) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-2xl"
      style={{ width: size, height: size, background: `${color}33` }}
      aria-hidden="true"
    >
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 40 40">
        <Shape kind={kind} color={color} />
      </svg>
    </div>
  )
}

function Shape({ kind, color }: { kind: Kind; color: string }) {
  const ink = '#3A2E3F'
  switch (kind) {
    case 'アクスタ':
      return (
        <g>
          <rect x="10" y="4" width="20" height="26" rx="4" fill="#fff" stroke={ink} strokeWidth="1.6" />
          <circle cx="20" cy="13" r="4.5" fill={color} />
          <path d="M13 26c1.5-5 4-7 7-7s5.5 2 7 7" fill={color} />
          <ellipse cx="20" cy="34" rx="11" ry="3" fill="#fff" stroke={ink} strokeWidth="1.6" />
        </g>
      )
    case 'ぬいぐるみ':
      return (
        <g stroke={ink} strokeWidth="1.6">
          <circle cx="11" cy="10" r="4.5" fill={color} />
          <circle cx="29" cy="10" r="4.5" fill={color} />
          <circle cx="20" cy="18" r="11" fill={color} />
          <ellipse cx="20" cy="33" rx="9" ry="5" fill={color} />
          <circle cx="16" cy="17" r="1" fill={ink} />
          <circle cx="24" cy="17" r="1" fill={ink} />
          <path d="M18 21.5q2 1.5 4 0" fill="none" />
        </g>
      )
    case 'トレカ':
      return (
        <g stroke={ink} strokeWidth="1.6">
          <rect x="7" y="7" width="18" height="26" rx="3" fill="#fff" transform="rotate(-8 16 20)" />
          <rect x="15" y="5" width="18" height="26" rx="3" fill={color} />
          <path d="M20 13l1.6 3.2 3.4.5-2.5 2.4.6 3.4-3.1-1.6-3.1 1.6.6-3.4-2.5-2.4 3.4-.5z" fill="#fff" strokeWidth="1" />
        </g>
      )
    case 'うちわ':
      return (
        <g stroke={ink} strokeWidth="1.6">
          <path d="M20 4c8 0 13 5 13 12s-6 11-13 11S7 23 7 16 12 4 20 4z" fill={color} />
          <path d="M20 27v10" />
          <path d="M15 14h10M17 19h6" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )
    case 'ペンライト':
      return (
        <g stroke={ink} strokeWidth="1.6">
          <rect x="16" y="3" width="8" height="21" rx="4" fill={color} />
          <rect x="15" y="24" width="10" height="13" rx="2" fill="#fff" />
          <path d="M18 28h4" />
        </g>
      )
    case '缶バッジ':
      return (
        <g stroke={ink} strokeWidth="1.6">
          <circle cx="20" cy="20" r="14" fill={color} />
          <circle cx="20" cy="20" r="9" fill="#fff" />
          <path d="M20 15.5l1.4 2.8 3.1.4-2.2 2.2.5 3-2.8-1.4-2.8 1.4.5-3-2.2-2.2 3.1-.4z" fill={color} strokeWidth="1" />
        </g>
      )
  }
}
