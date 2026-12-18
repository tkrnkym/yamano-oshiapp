import { useStore, type ScreenName } from '../store'
import { Icon, type IconName } from './Icon'

const ITEMS: { name: ScreenName; label: string; icon: IconName }[] = [
  { name: 'home', label: 'ホーム', icon: 'home' },
  { name: 'calendar', label: 'カレンダー', icon: 'calendar' },
  { name: 'news', label: 'お知らせ', icon: 'bell' },
  { name: 'my', label: 'マイページ', icon: 'user' },
]

/** 資料どおり「ホーム／カレンダー／＋／お知らせ／マイページ」 */
export function BottomNav() {
  const { route, tab, setSheet } = useStore()
  const unread = 3 // モックでは未読件数を固定
  const item = (it: (typeof ITEMS)[number]) => {
    const on = route.name === it.name
    return (
      <button
        key={it.name}
        onClick={() => tab(it.name)}
        aria-current={on ? 'page' : undefined}
        className={`relative flex flex-1 flex-col items-center gap-0.5 pt-2 text-[10px] font-bold ${on ? 'text-bp-strong' : 'text-bp-sub'}`}
      >
        <Icon name={it.icon} size={24} stroke={on ? 2.2 : 1.8} />
        {it.label}
        {it.name === 'news' && (
          <span className="absolute top-1 left-1/2 ml-1.5 flex size-4 items-center justify-center rounded-full bg-bp-strong text-[9px] text-white">
            {unread}
            <span className="sr-only">件の未読</span>
          </span>
        )}
      </button>
    )
  }
  return (
    <nav aria-label="メインメニュー" className="absolute inset-x-0 bottom-0 z-30 flex h-[84px] items-start border-t border-bp-line bg-white px-2 pb-5">
      {ITEMS.slice(0, 2).map(item)}
      <div className="flex flex-1 justify-center">
        <button
          onClick={() => setSheet({ kind: 'plus' })}
          aria-label="追加メニューを開く"
          className="-mt-5 flex size-14 items-center justify-center rounded-full bg-bp-strong text-white shadow-[0_6px_16px_rgba(214,51,106,0.4)]"
        >
          <Icon name="plus" size={28} stroke={2.4} />
        </button>
      </div>
      {ITEMS.slice(2).map(item)}
    </nav>
  )
}
