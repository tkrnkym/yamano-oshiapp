export type Screen = 'home' | 'live' | 'import' | 'goods' | 'trade'

export type Oshi = { id: string; name: string; color: string }

export const OSHI: Oshi[] = [
  { id: 'all', name: 'すべて', color: '#F2FF82' },
  { id: 'haru', name: 'ハル', color: '#FFB8D9' },
  { id: 'minato', name: 'ミナト', color: '#9EE7FF' },
]

export type Nav = (to: Screen) => void
