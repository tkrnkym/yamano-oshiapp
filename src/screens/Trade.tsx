import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Steps } from '../components/Steps'
import type { Nav } from '../types'

const matches = [
  { id: 'sora', give: 'ハル', want: 'ミナト', name: 'sora さん', rate: '評価 4.9 ・ 取引 12回', meet: '開場前 15:00 ・ 22ゲート付近' },
  { id: 'yuki', give: '春ver.', want: '冬ver.', name: 'yuki さん', rate: '評価 4.7 ・ 取引 5回', meet: '終演後 ・ 水道橋駅 西口' },
  { id: 'rin', give: '夏ver.', want: 'ミナト', name: 'rin さん', rate: '評価 5.0 ・ 取引 3回', meet: '開場前 15:30 ・ 物販列の出口' },
]

const methods = ['会場手渡し', '郵送']

function Swatch({ label, className }: { label: string; className: string }) {
  return (
    <div
      className={`flex size-13 items-end justify-center rounded-[14px] pb-1 text-[10px] font-extrabold ${className}`}
    >
      {label}
    </div>
  )
}

export function Trade({ go }: { go: Nav }) {
  const [method, setMethod] = useState('会場手渡し')
  const [applied, setApplied] = useState<Set<string>>(new Set())

  return (
    <div className="flex flex-col gap-3.5">
      <header className="flex items-end justify-between">
        <h1 className="display">Trade</h1>
        <button
          onClick={() => go('goods')}
          className="flex h-11 items-center gap-1.5 rounded-full bg-navy px-4 text-[13px] font-bold text-white"
        >
          <Icon name="plus" size={18} />
          譲・求を出す
        </button>
      </header>

      <div className="flex gap-1.5">
        <span className="chip flex items-center bg-navy text-white">1/11 東京ドーム</span>
        {methods.map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            aria-pressed={method === m}
            className={`chip ${method === m ? 'bg-accent' : 'bg-mist'}`}
          >
            {m}
          </button>
        ))}
      </div>

      <section className="flex items-center gap-3.5 rounded-card bg-navy p-4 text-white">
        <div className="text-[56px] leading-[0.9] font-extrabold tracking-[-0.04em]">
          {matches.length}
          <span className="text-base">人</span>
        </div>
        <div className="flex-1">
          <div className="eyebrow text-accent">条件が一致</div>
          <p className="mt-1 text-[13px] text-white/80">
            同じ公演に参加し、あなたの重複と欲しい物が合う相手です。
          </p>
        </div>
      </section>

      <ul className="flex flex-col gap-2.5">
        {matches.map((m) => {
          const done = applied.has(m.id)
          return (
            <li key={m.id} className="flex flex-col gap-2.5 rounded-card bg-mist p-3.5">
              <div className="flex items-center gap-2.5">
                <Swatch label={`譲 ${m.give}`} className="bg-tint-1" />
                <span className="text-blue">
                  <Icon name="swap" />
                </span>
                <Swatch label={`求 ${m.want}`} className="bg-accent" />
                <div className="ml-1 min-w-0 flex-1">
                  <div className="font-extrabold">{m.name}</div>
                  <div className="text-xs text-muted">{m.rate}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="flex-1 text-xs text-muted">{m.meet}</div>
                <button
                  onClick={() => setApplied((p) => new Set(p).add(m.id))}
                  disabled={done}
                  className={`h-11 rounded-full px-4.5 text-[13px] font-extrabold ${
                    done ? 'bg-white text-muted' : 'bg-navy text-white'
                  }`}
                >
                  {done ? '申込済み' : '申し込む'}
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      <section className="rounded-card border border-line p-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="eyebrow">取引中 1件</h2>
          <span className="text-xs font-bold text-blue">待ち合わせ確定</span>
        </div>
        <Steps labels={['申込', '承認', '受け渡し', '評価']} done={2} />
        <p className="mt-2 text-xs text-muted">
          やり取りは定型メッセージのみ。前払いの要求は通報できます。
        </p>
      </section>
    </div>
  )
}
