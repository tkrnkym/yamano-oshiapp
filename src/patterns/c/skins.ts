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

/** color はプリセットの id、または「oshi:ハル」のように推し色 */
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

/** 推し色からテーマを作る。濃い色は黒、淡い色は白を混ぜて作る */
function fromOshi(hex: string) {
  return {
    bp: hex,
    strong: `color-mix(in oklab, ${hex} 58%, black)`,
    soft: `color-mix(in oklab, ${hex} 28%, white)`,
    bg: `color-mix(in oklab, ${hex} 6%, white)`,
    line: `color-mix(in oklab, ${hex} 16%, white)`,
  }
}

export function palette(skin: Skin) {
  if (skin.color.startsWith('oshi:')) {
    const name = skin.color.slice(5)
    return { name: `推し色（${name}）`, hex: MEMBERS.find((m) => m.name === name)?.color ?? '#F26A92', ...fromOshi(MEMBERS.find((m) => m.name === name)?.color ?? '#F26A92') }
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
