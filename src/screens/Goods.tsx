import { useState } from 'react'
import { Icon } from '../components/Icon'
import type { Nav } from '../types'

type Status = 'own' | 'dup' | 'want'
type Item = { name: string; type: string; count: number; status: Status; tint: string }

const items: Item[] = [
  { name: 'アクスタ ハル', type: 'アクスタ', count: 2, status: 'dup', tint: 'bg-tint-1' },
  { name: '缶バッジ ミナト', type: '缶バッジ', count: 1, status: 'own', tint: 'bg-mist' },
  { name: 'トレカ 春ver.', type: 'トレカ', count: 3, status: 'dup', tint: 'bg-tint-2' },
  { name: 'ぬいぐるみ S', type: 'ぬい', count: 1, status: 'own', tint: 'bg-mist' },
  { name: '缶バッジ ハル', type: '缶バッジ', count: 2, status: 'dup', tint: 'bg-tint-1' },
  { name: 'トレカ 冬ver.', type: 'トレカ', count: 0, status: 'want', tint: 'bg-tint-2' },
  { name: 'アクスタ ミナト', type: 'アクスタ', count: 0, status: 'want', tint: 'bg-mist' },
  { name: 'トレカ 夏ver.', type: 'トレカ', count: 1, status: 'own', tint: 'bg-tint-1' },
  { name: 'ぬいぐるみ M', type: 'ぬい', count: 1, status: 'own', tint: 'bg-tint-2' },
]

const types = ['すべて', 'アクスタ', '缶バッジ', 'トレカ', 'ぬい']
const tabs: { id: Status; label: string; total: number }[] = [
  { id: 'own', label: '所持', total: 128 },
  { id: 'dup', label: '重複', total: 14 },
  { id: 'want', label: '欲しい', total: 9 },
]

export function Goods({ go }: { go: Nav }) {
  const [type, setType] = useState('すべて')
  const [tab, setTab] = useState<Status>('own')

  // 「所持」は重複も含む。「欲しい」は未所持のみ。
  const shown = items.filter(
    (i) =>
      (type === 'すべて' || i.type === type) &&
      (tab === 'own' ? i.status !== 'want' : i.status === tab),
  )

  return (
    <div className="flex flex-col gap-3.5">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="display">Goods</h1>
          <p className="mt-1.5 text-[13px] text-muted">128点 ・ うち重複 14点</p>
        </div>
        <button
          onClick={() => go('import')}
          className="flex h-11 items-center gap-1.5 rounded-full bg-navy px-4 text-[13px] font-bold text-white"
        >
          <Icon name="cam" size={18} />
          まとめて登録
        </button>
      </header>

      <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5">
        {types.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            aria-pressed={type === t}
            className={`chip ${type === t ? 'bg-navy text-white' : 'bg-mist'}`}
          >
            {t}
          </button>
        ))}
      </div>

      <section className="rounded-card bg-navy p-4 text-white">
        <div className="flex items-end justify-between">
          <div>
            <div className="eyebrow text-accent">シリーズ</div>
            <div className="mt-1 text-base font-black">TOUR 2027 ランダム缶バッジ</div>
          </div>
          <div className="text-3xl leading-none font-extrabold tracking-[-0.03em]">
            10<span className="text-sm"> / 12</span>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="コンプ率"
          aria-valuenow={83}
          aria-valuemin={0}
          aria-valuemax={100}
          className="mt-3 h-2 rounded-full bg-white/20"
        >
          <div className="h-full w-[83%] rounded-full bg-accent" />
        </div>
        <p className="mt-2 text-xs text-white/80">あと2種でコンプ。譲れる重複が3点あります。</p>
      </section>

      <div role="tablist" className="flex gap-5 border-b border-line font-bold">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px h-11 border-b-[3px] ${
              tab === t.id ? 'border-navy' : 'border-transparent text-muted'
            }`}
          >
            {t.label} {t.total}
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-3 gap-2.5">
        {shown.map((i) => (
          <li key={i.name}>
            <div className={`relative aspect-square rounded-[18px] ${i.tint}`}>
              {i.status === 'dup' && (
                <span className="absolute top-2 left-2 rounded-full bg-accent px-2 py-0.5 text-[10px] font-extrabold">
                  重複
                </span>
              )}
              {i.status === 'want' && (
                <span className="absolute top-2 left-2 rounded-full bg-navy px-2 py-0.5 text-[10px] font-extrabold text-white">
                  欲しい
                </span>
              )}
              {i.count > 0 && (
                <span className="absolute right-2 bottom-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold">
                  {i.count}
                </span>
              )}
            </div>
            <div className="mt-1.5 truncate text-xs font-bold">{i.name}</div>
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="py-6 text-center text-sm text-muted">該当するグッズはありません。</p>
      )}
    </div>
  )
}
