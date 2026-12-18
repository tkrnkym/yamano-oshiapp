import type { EventType } from '../data'

export const TAG_STYLE: Record<EventType, string> = {
  ライブ: 'bg-[#FCD9E4] text-[#B42A56]',
  イベント: 'bg-[#E3E4FB] text-[#4F53C4]',
  遠征: 'bg-[#D7F3EC] text-[#17705D]',
}
export const DOT_COLOR: Record<EventType, string> = { ライブ: '#F26A92', イベント: '#7B7FE0', 遠征: '#2FBF8A' }

export const inputCls =
  'h-12 w-full rounded-2xl border border-bp-line bg-bp-bg px-4 text-[15px] text-bp-ink outline-none focus:border-bp-strong'
