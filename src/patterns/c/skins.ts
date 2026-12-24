import type { CSSProperties } from 'react'
import { MEMBERS } from '../b/data'

/** テーマカラーのプリセット。strong は白文字で 4.5:1 以上になる濃さ */
export const PRESETS = [
  { id: 'pink', name: 'ピンク', bp: '#F26A92', strong: '#D6336A', soft: '#FCDBE5', bg: '#FDF6F8', line: '#F1E3E8' },
  { id: 'sky', name: 'スカイ', bp: '#5AA9E6', strong: '#1F6FB2', soft: '#DCEBFA', bg: '#F4F8FD', line: '#DDE7F2' },
  { id: 'mint', name: 'ミント', bp: '#3CC4A0', strong: '#13795F', soft: '#D3F2E8', bg: '#F3FBF8', line: '#D9EEE6' },
  { id: 'lavender', name: 'ラベンダー', bp: '#A88BE8', strong: '#6A47C2', soft: '#E9E0FA', bg: '#F8F5FD', line: '#E6DEF4' },
  { id: 'sunset', name: 'サンセット', bp: '#F59A4A', strong: '#B4541A', soft: '#FDE6D2', bg: '#FFF8F2', line: '#F3E2D3' },
  { id: 'mono', name: 'モノクロ', bp: '#4A4A55', strong: '#1F1F24', soft: '#E4E4E8', bg: '#F5F5F7', line: '#E2E2E6' },
] as const

export const PATTERNS = [
  { id: 'none', name: 'なし' },
  { id: 'dot', name: 'ドット' },
  { id: 'heart', name: 'ハート' },
  { id: 'star', name: 'スター' },
] as const

export type PatternId = (typeof PATTERNS)[number]['id']

/** color はプリセットの id、「oshi:ハル」、「custom:#RRGGBB」のいずれか */
export type Skin = { color: string; pattern: PatternId }

export const DEFAULT_SKIN: Skin = { color: 'pink', pattern: 'dot' }

const KEY = 'oshi-note-c-skin'

export function loadSkin(): Skin {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '') as Skin
    if (s && typeof s.color === 'string' && PATTERNS.some((p) => p.id === s.pattern)) return s
  } catch {
    // 保存がない、または壊れているときは既定に戻す
  }
  return DEFAULT_SKIN
}

export function saveSkin(s: Skin) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    // 保存できない環境では画面内だけで切り替える
  }
}

/** カラーパレットの色。白は背景と見分けられないので入れない */
export const SWATCHES = [
  '#E53935', '#F06292', '#FF8A65', '#FFB300', '#FDD835', '#9CCC65',
  '#43A047', '#26A69A', '#29B6F6', '#1E88E5', '#3949AB', '#7E57C2',
  '#AB47BC', '#8D6E63', '#B0BEC5', '#546E7A', '#37474F', '#212121',
]

/** #RGB・#RRGGBB・# なしを受け付け、#RRGGBB（大文字）にそろえる。読めなければ null */
export function normalizeHex(input: string): string | null {
  const v = input.trim().replace(/^#/, '')
  if (/^[0-9a-fA-F]{3}$/.test(v)) return `#${[...v].map((c) => c + c).join('')}`.toUpperCase()
  if (/^[0-9a-fA-F]{6}$/.test(v)) return `#${v}`.toUpperCase()
  return null
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const toHex = (c: number[]) => `#${c.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('')}`.toUpperCase()
const mix = (hex: string, to: number, t: number) => toHex(rgb(hex).map((x) => x + (to - x) * t))

function luminance(hex: string) {
  const [r, g, b] = rgb(hex).map((x) => {
    const c = x / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** 白文字とのコントラスト比 */
export function contrastWithWhite(hex: string) {
  return 1.05 / (luminance(hex) + 0.05)
}

/**
 * 1色からテーマを作る。ボタン・文字用の色は、白文字で 4.5:1 になるまで黒を混ぜて濃くする。
 * 淡い色と背景は白を混ぜて作る
 */
function fromHex(hex: string) {
  let strong = hex
  for (let t = 0.05; contrastWithWhite(strong) < 4.5 && t <= 1; t += 0.05) strong = mix(hex, 0, t)
  return { bp: hex, strong, soft: mix(hex, 255, 0.72), bg: mix(hex, 255, 0.95), line: mix(hex, 255, 0.85) }
}

/** color はプリセットの id、「oshi:ハル」（推し色）、「custom:#RRGGBB」（自分で選んだ色） */
export function palette(skin: Skin) {
  if (skin.color.startsWith('oshi:')) {
    const name = skin.color.slice(5)
    const hex = MEMBERS.find((m) => m.name === name)?.color ?? '#F26A92'
    return { name: `推し色（${name}）`, hex, ...fromHex(hex) }
  }
  if (skin.color.startsWith('custom:')) {
    const hex = normalizeHex(skin.color.slice(7)) ?? '#F26A92'
    return { name: `カスタム（${hex}）`, hex, ...fromHex(hex) }
  }
  const p = PRESETS.find((x) => x.id === skin.color) ?? PRESETS[0]
  return { ...p, hex: p.bp }
}

function patternSvg(id: PatternId, hex: string) {
  const c = hex.replace('#', '%23')
  if (id === 'dot') return `<svg xmlns='http://www.w3.org/2000/svg' width='22' height='22'><circle cx='4' cy='4' r='1.6' fill='${c}' fill-opacity='0.22'/><circle cx='15' cy='15' r='1.6' fill='${c}' fill-opacity='0.22'/></svg>`
  if (id === 'heart')
    return `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><path d='M11 15s-5-3-5-6.6A2.8 2.8 0 0 1 11 7a2.8 2.8 0 0 1 5 1.4C16 12 11 15 11 15z' fill='${c}' fill-opacity='0.16'/><path d='M33 37s-5-3-5-6.6A2.8 2.8 0 0 1 33 29a2.8 2.8 0 0 1 5 1.4C38 34 33 37 33 37z' fill='${c}' fill-opacity='0.16'/></svg>`
  if (id === 'star')
    return `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><path d='M12 5l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L6.2 9.3l4-.6z' fill='${c}' fill-opacity='0.18'/><circle cx='36' cy='34' r='1.8' fill='${c}' fill-opacity='0.22'/></svg>`
  return ''
}

/** スマホ枠に流し込む CSS 変数と背景の柄 */
export function skinStyle(skin: Skin): CSSProperties {
  const p = palette(skin)
  const svg = patternSvg(skin.pattern, p.hex)
  return {
    '--color-bp': p.bp,
    '--color-bp-strong': p.strong,
    '--color-bp-soft': p.soft,
    '--color-bp-bg': p.bg,
    '--color-bp-line': p.line,
    backgroundImage: svg ? `url("data:image/svg+xml,${svg.replace(/"/g, "'")}")` : undefined,
  } as CSSProperties
}
