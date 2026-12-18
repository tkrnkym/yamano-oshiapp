import type { Nav, Screen } from '../types'
import { Icon, type IconName } from './Icon'

const items: { to: Screen; icon: IconName; label: string }[] = [
  { to: 'home', icon: 'home', label: 'ホーム' },
  { to: 'live', icon: 'cal', label: '予定' },
  { to: 'goods', icon: 'box', label: 'グッズ' },
  { to: 'trade', icon: 'swap', label: '交換' },
]

export function BottomNav({ current, go }: { current: Screen; go: Nav }) {
  const tab = ({ to, icon, label }: (typeof items)[number]) => (
    <button
      key={to}
      onClick={() => go(to)}
      aria-current={current === to ? 'page' : undefined}
      className={`flex h-13 w-14 flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
        current === to ? 'text-accent' : 'text-white/75'
      }`}
    >
      <Icon name={icon} />
      {label}
    </button>
  )
  return (
    <nav
      aria-label="メイン"
      className="absolute inset-x-4 bottom-4 flex h-17 items-center justify-around rounded-full bg-navy px-2"
    >
      {items.slice(0, 2).map(tab)}
      <button
        onClick={() => go('import')}
        aria-label="取り込み"
        className="flex size-13 items-center justify-center rounded-full bg-accent text-navy"
      >
        <Icon name="plus" />
      </button>
      {items.slice(2).map(tab)}
    </nav>
  )
}
