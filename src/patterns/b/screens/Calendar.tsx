import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Card, Field, PrimaryBtn, SectionTitle, Sheet, Tag } from '../components/ui'
import { DOT_COLOR, inputCls } from '../components/styles'
import { mdw, parseDate, type EventType, type OshiEvent } from '../data'
import { useStore } from '../store'

const WEEK = ['日', '月', '火', '水', '木', '金', '土']

function key(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

export function Calendar() {
  const { data, setSheet, route, replace } = useStore()
  // ＋メニューから追加したときは、その日を選んだ状態で開く
  const start = route.param && /^\d{4}-\d{2}-\d{2}$/.test(route.param) ? route.param : '2027-01-11'
  const [ym, setYm] = useState({ y: parseDate(start).getFullYear(), m: parseDate(start).getMonth() })
  const [sel, setSel] = useState(start)
  const [adding, setAdding] = useState(route.param === 'new')
  const added = (date: string) => {
    setSel(date)
    setYm({ y: parseDate(date).getFullYear(), m: parseDate(date).getMonth() })
  }
  // ＋メニューから開いたフォームは、閉じたら「選んだ日」の表示に差し替える（戻るで再び開かないように）
  const closeAdd = (date = sel) => {
    setAdding(false)
    if (route.param === 'new') replace('calendar', date)
  }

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
        <button onClick={() => setAdding(true)} className="flex h-9 items-center gap-1 rounded-full bg-bp-strong px-3.5 text-[13px] font-bold text-white">
          <Icon name="plus" size={16} stroke={2.6} /> 予定
        </button>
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
        <Card className="text-center text-[13px] text-bp-sub">予定はありません。右上の「予定」から追加できます</Card>
      ) : (
        selected.map((e) => <EventRow key={e.id} e={e} onOpen={() => setSheet({ kind: 'event', id: e.id })} />)
      )}

      <SectionTitle>この月の予定（{monthEvents.length}件）</SectionTitle>
      <div className="space-y-2">
        {monthEvents.map((e) => (
          <EventRow key={e.id} e={e} onOpen={() => setSheet({ kind: 'event', id: e.id })} />
        ))}
      </div>
      {adding && <AddEvent date={sel} onClose={closeAdd} onAdded={added} />}
    </div>
  )
}

const TYPES: EventType[] = ['ライブ', 'イベント', '遠征']

/** 予定の追加。遠征のときは交通・宿・メモも残せる */
function AddEvent({ date: initial, onClose, onAdded }: { date: string; onClose: (date?: string) => void; onAdded: (date: string) => void }) {
  const { update, notify } = useStore()
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(initial)
  const [type, setType] = useState<EventType>('ライブ')
  const [place, setPlace] = useState('')
  const [time, setTime] = useState('')
  const [move, setMove] = useState('')
  const [stay, setStay] = useState('')
  const save = () => {
    const e: OshiEvent = {
      id: `ev-${Date.now()}`,
      date,
      title,
      place: place || '未定',
      time: time || '時間未定',
      type,
      plan: type === '遠征' && (move || stay) ? { move: move || '未定', stay: stay || '未定', memo: '' } : undefined,
    }
    update((d) => ({ ...d, events: [...d.events, e].sort((a, b) => a.date.localeCompare(b.date)) }))
    notify(`${mdw(date)} に予定を追加しました`)
    onAdded(date)
    onClose(date)
  }
  return (
    <Sheet title="予定を追加" onClose={() => onClose()}>
      <Field label="種類">
        <div className="flex gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              aria-pressed={t === type}
              className={`h-10 flex-1 rounded-full border text-[13px] font-bold ${t === type ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white text-bp-sub'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </Field>
      <Field label="タイトル" input>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例：LUMINA LIVE TOUR 2027 名古屋公演" className={inputCls} />
      </Field>
      <Field label="日付" input>
        <input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} className={inputCls} />
      </Field>
      <Field label="場所" input>
        <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="例：バンテリンドーム ナゴヤ" className={inputCls} />
      </Field>
      <Field label="時間" input>
        <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="例：開場 16:00 / 開演 18:00" className={inputCls} />
      </Field>
      {type === '遠征' && (
        <>
          <Field label="交通" input>
            <input value={move} onChange={(e) => setMove(e.target.value)} placeholder="例：新幹線 のぞみ 東京 9:00 発" className={inputCls} />
          </Field>
          <Field label="宿" input>
            <input value={stay} onChange={(e) => setStay(e.target.value)} placeholder="例：名古屋駅周辺 1泊" className={inputCls} />
          </Field>
        </>
      )}
      <PrimaryBtn onClick={save} disabled={!title}>
        追加する
      </PrimaryBtn>
    </Sheet>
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
