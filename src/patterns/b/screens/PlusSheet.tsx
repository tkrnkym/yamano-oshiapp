import { useState } from 'react'
import { Icon, type IconName } from '../components/Icon'
import { Sheet } from '../components/ui'
import { useStore } from '../store'
import { AddExpense } from './Money'

/** 下部ナビの＋。追加先を選ぶ */
export function PlusSheet() {
  const { setSheet, go } = useStore()
  const [expense, setExpense] = useState(false)
  const close = () => setSheet(null)
  if (expense) return <AddExpense onClose={close} />
  const items: { label: string; sub: string; icon: IconName; bg: string; fg: string; act: () => void }[] = [
    { label: '予定', sub: 'ライブ・イベント・遠征', icon: 'calendar', bg: '#FDF0E1', fg: '#E08A1E', act: () => go('calendar', 'new') },
    { label: 'グッズ', sub: '手に入れたグッズを登録', icon: 'bag', bg: '#FCE3EA', fg: '#E0517A', act: () => go('goods', 'new') },
    { label: '交換', sub: 'グッズを選んで交換に出す', icon: 'swap', bg: '#EEE6FB', fg: '#8A62D6', act: () => go('goods', 'トレカ:select') },
    { label: '支出', sub: 'チケット・グッズ・遠征費', icon: 'wallet', bg: '#DDF5EC', fg: '#20A374', act: () => setExpense(true) },
    { label: '記録', sub: 'セトリと感想を残す', icon: 'note', bg: '#E2F0FB', fg: '#3484D0', act: () => go('record', 'new') },
  ]
  return (
    <Sheet title="追加する" onClose={close}>
      <div className="grid grid-cols-2 gap-2.5">
        {items.map((it) => (
          <button key={it.label} onClick={it.act} className="flex flex-col items-start gap-2 rounded-[20px] p-4 text-left" style={{ background: it.bg }}>
            <span className="flex size-10 items-center justify-center rounded-full bg-white" style={{ color: it.fg }}>
              <Icon name={it.icon} size={20} />
            </span>
            <span>
              <span className="block text-[15px] font-extrabold">{it.label}</span>
              <span className="text-[11px] text-bp-sub">{it.sub}</span>
            </span>
          </button>
        ))}
      </div>
    </Sheet>
  )
}

