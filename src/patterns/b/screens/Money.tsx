import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Card, Field, PrimaryBtn, SectionTitle, Sheet, SubHeader } from '../components/ui'
import { inputCls } from '../components/styles'
import { EXPENSE_CATS, MEMBERS, yen, type ExpenseCat } from '../data'
import { useStore } from '../store'

const BUDGET = 60000

export function Money() {
  const { data } = useStore()
  const [adding, setAdding] = useState(false)
  const total = data.expenses.reduce((n, e) => n + e.amount, 0)
  const rate = Math.min(1, total / BUDGET)
  const byCat = EXPENSE_CATS.map((c) => ({ label: c, value: data.expenses.filter((e) => e.cat === c).reduce((n, e) => n + e.amount, 0) }))
  const byOshi = MEMBERS.map((m) => ({ label: m.name, value: data.expenses.filter((e) => e.oshi === m.name).reduce((n, e) => n + e.amount, 0) })).filter(
    (x) => x.value > 0,
  )
  return (
    <div className="pb-32">
      <SubHeader
        title="収支管理"
        right={
          <button onClick={() => setAdding(true)} className="mr-2 flex h-9 items-center gap-1 rounded-full bg-bp-strong px-3.5 text-[13px] font-bold text-white">
            <Icon name="plus" size={16} stroke={2.6} /> 支出
          </button>
        }
      />
      <div className="px-5">
        <Card>
          <p className="text-[13px] font-bold text-bp-sub">2026年12月の支出</p>
          <p className="mt-1 text-[34px] leading-none font-extrabold">{yen(total)}</p>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-bp-line" role="progressbar" aria-valuenow={Math.round(rate * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="予算の使用率">
            <div className={`h-full rounded-full ${total > BUDGET ? 'bg-[#B42A56]' : 'bg-bp'}`} style={{ width: `${rate * 100}%` }} />
          </div>
          <p className="mt-2 flex justify-between text-[12px] text-bp-sub">
            <span>予算 {yen(BUDGET)} の {Math.round((total / BUDGET) * 100)}%</span>
            <span className="font-bold">{total > BUDGET ? `${yen(total - BUDGET)} 超過` : `残り ${yen(BUDGET - total)}`}</span>
          </p>
        </Card>

        <SectionTitle>区分別</SectionTitle>
        <Card>
          <Bars rows={byCat} />
        </Card>
        <SectionTitle>推し別</SectionTitle>
        <Card>
          <Bars rows={byOshi} />
        </Card>

        <SectionTitle>明細</SectionTitle>
        <Card className="p-0">
          <ul className="divide-y divide-bp-line">
            {[...data.expenses].reverse().map((e) => (
              <li key={e.id} className="flex items-center gap-3 px-4 py-3">
                <span className="w-11 shrink-0 text-[12px] font-bold text-bp-sub">{e.date}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-bold">{e.title}</span>
                  <span className="text-[11px] text-bp-sub">
                    {e.cat} ・ {e.oshi}
                  </span>
                </span>
                <span className="text-[14px] font-extrabold">{yen(e.amount)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      {adding && <AddExpense onClose={() => setAdding(false)} />}
    </div>
  )
}

/** 系列は1つなので単色の棒に値を直接添える */
function Bars({ rows }: { rows: { label: string; value: number }[] }) {
  const max = Math.max(...rows.map((r) => r.value), 1)
  return (
    <ul className="space-y-3">
      {rows.map((r) => (
        <li key={r.label} className="flex items-center gap-3 text-[13px]">
          <span className="w-16 shrink-0 font-bold">{r.label}</span>
          <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-bp-bg">
            <span className="block h-full rounded-full bg-bp" style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
          <span className="w-16 shrink-0 text-right font-bold tabular-nums">{yen(r.value)}</span>
        </li>
      ))}
    </ul>
  )
}

export function AddExpense({ onClose }: { onClose: () => void }) {
  const { update, notify } = useStore()
  const [amount, setAmount] = useState('')
  const [cat, setCat] = useState<ExpenseCat>('グッズ')
  const [title, setTitle] = useState('')
  const [oshi, setOshi] = useState('ハル')
  const n = Number(amount.replace(/[^0-9]/g, ''))
  const save = () => {
    update((d) => ({
      ...d,
      expenses: [...d.expenses, { id: `x-${Date.now()}`, date: '12/18', cat, title: title || cat, amount: n, oshi }],
    }))
    notify(`${yen(n)} を追加しました`)
    onClose()
  }
  return (
    <Sheet title="支出を追加" onClose={onClose}>
      <Field label="金額" input>
        <input inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="例：3000" className={inputCls} />
      </Field>
      <Field label="区分">
        <div className="flex flex-wrap gap-2">
          {EXPENSE_CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={c === cat}
              className={`h-9 rounded-full border px-3.5 text-[13px] font-bold ${c === cat ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white text-bp-sub'}`}
            >
              {c}
            </button>
          ))}
        </div>
      </Field>
      <Field label="内容" input>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="例：ランダム缶バッジ" className={inputCls} />
      </Field>
      <Field label="推し">
        <div className="flex flex-wrap gap-2">
          {MEMBERS.map((m) => (
            <button
              key={m.name}
              onClick={() => setOshi(m.name)}
              aria-pressed={m.name === oshi}
              className={`flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-bold ${m.name === oshi ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white text-bp-sub'}`}
            >
              <span className="size-2.5 rounded-full" style={{ background: m.color }} />
              {m.name}
            </button>
          ))}
        </div>
      </Field>
      <PrimaryBtn onClick={save} disabled={!n}>
        追加する
      </PrimaryBtn>
    </Sheet>
  )
}
