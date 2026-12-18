import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Card, SectionTitle, Tag } from '../components/ui'
import { DOT_COLOR } from '../components/styles'
import { mdw, parseDate, type OshiEvent } from '../data'
import { useStore } from '../store'

const WEEK = ['日', '月', '火', '水', '木', '金', '土']

function key(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

export function Calendar() {
  const { data, setSheet } = useStore()
  const [ym, setYm] = useState({ y: 2027, m: 0 })
  const [sel, setSel] = useState('2027-01-11')

  const first = new Date(ym.y, ym.m, 1).getDay()
  const days = new Date(ym.y, ym.m + 1, 0).getDate()
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  const byDate = (k: string) => data.events.filter((e) => e.date === k)
  const shift = (n: number) => setYm(({ y, m }) => ({ y: m + n < 0 ? y - 1 : m + n > 11 ? y + 1 : y, m: (m + n + 12) % 12 }))
  const selected = byDate(sel)
  const monthEvents = data.events.filter((e) => {
    const d = parseDate(e.date)
    return d.getFullYear() === ym.y && d.getMonth() === ym.m
  })

  return (
    <div className="px-5 pb-32">
      <header className="flex items-center justify-between pt-5 pb-3">
        <h1 className="text-[22px] font-extrabold">カレンダー</h1>
      </header>
      <Card>
        <div className="mb-2 flex items-center justify-between">
          <button onClick={() => shift(-1)} aria-label="前の月" className="flex size-10 items-center justify-center rounded-full bg-bp-bg">
            <Icon name="back" size={18} />
          </button>
          <p className="text-[16px] font-extrabold" aria-live="polite">
            {ym.y}年 {ym.m + 1}月
          </p>
          <button onClick={() => shift(1)} aria-label="次の月" className="flex size-10 items-center justify-center rounded-full bg-bp-bg">
            <Icon name="next" size={18} />
          </button>
        </div>
        <div className="grid grid-cols-7 text-center text-[11px] font-bold text-bp-sub">
          {WEEK.map((w, i) => (
            <span key={w} className={`py-1 ${i === 0 ? 'text-[#C2335F]' : i === 6 ? 'text-[#4F53C4]' : ''}`}>
              {w}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {cells.map((d, i) => {
            if (!d) return <span key={`b${i}`} />
            const k = key(ym.y, ym.m, d)
            const evs = byDate(k)
            const on = k === sel
            return (
              <button
                key={k}
                onClick={() => setSel(k)}
                aria-pressed={on}
                aria-label={`${ym.m + 1}月${d}日${evs.length ? `、予定${evs.length}件` : ''}`}
                className="flex h-11 flex-col items-center justify-center gap-0.5"
              >
                <span className={`flex size-7 items-center justify-center rounded-full text-[13px] font-bold ${on ? 'bg-bp-strong text-white' : ''}`}>{d}</span>
                <span className="flex h-1.5 gap-0.5">
                  {evs.map((e) => (
                    <span key={e.id} className="size-1.5 rounded-full" style={{ background: DOT_COLOR[e.type] }} />
                  ))}
                </span>
              </button>
            )
          })}
        </div>
        <div className="mt-2 flex justify-center gap-4 text-[11px] text-bp-sub">
          {(['ライブ', 'イベント', '遠征'] as const).map((t) => (
            <span key={t} className="flex items-center gap-1">
              <span className="size-2 rounded-full" style={{ background: DOT_COLOR[t] }} />
              {t}
            </span>
          ))}
        </div>
      </Card>

      <SectionTitle>{mdw(sel)} の予定</SectionTitle>
      {selected.length === 0 ? (
        <Card className="text-center text-[13px] text-bp-sub">予定はありません。下の＋から追加できます</Card>
      ) : (
        selected.map((e) => <EventRow key={e.id} e={e} onOpen={() => setSheet({ kind: 'event', id: e.id })} />)
      )}

      <SectionTitle>この月の予定（{monthEvents.length}件）</SectionTitle>
      <div className="space-y-2">
        {monthEvents.map((e) => (
          <EventRow key={e.id} e={e} onOpen={() => setSheet({ kind: 'event', id: e.id })} />
        ))}
      </div>
    </div>
  )
}

function EventRow({ e, onOpen }: { e: OshiEvent; onOpen: () => void }) {
  return (
    <button onClick={onOpen} className="block w-full text-left">
      <Card className="flex items-center gap-3">
        <span className="w-16 shrink-0 text-[13px] font-extrabold text-bp-strong">{mdw(e.date)}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-bold">{e.title}</span>
          <span className="block text-[12px] text-bp-sub">
            {e.place}
            {e.plan && ' ・ 遠征プランあり'}
          </span>
        </span>
        <Tag type={e.type} />
      </Card>
    </button>
  )
}
