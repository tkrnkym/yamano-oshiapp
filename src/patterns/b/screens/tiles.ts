import type { IconName } from '../components/Icon'
import type { ScreenName } from '../store'

/** 6機能のタイル。並びと配色は資料 p.12 に合わせる */
export const TILES: { name: ScreenName; label: string; icon: IconName; bg: string; fg: string }[] = [
  { name: 'calendar', label: 'カレンダー', icon: 'calendar', bg: '#FDF0E1', fg: '#E08A1E' },
  { name: 'goods', label: 'グッズ管理', icon: 'bag', bg: '#FCE3EA', fg: '#E0517A' },
  { name: 'venue', label: 'キャパ情報', icon: 'venue', bg: '#E2F0FB', fg: '#3484D0' },
  { name: 'money', label: '収支管理', icon: 'wallet', bg: '#DDF5EC', fg: '#20A374' },
  { name: 'record', label: 'セトリ・記録', icon: 'note', bg: '#EEE6FB', fg: '#8A62D6' },
  { name: 'coord', label: 'コーデ管理', icon: 'shirt', bg: '#FCE3EA', fg: '#E0517A' },
]
