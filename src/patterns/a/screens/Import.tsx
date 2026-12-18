import { useState } from 'react'
import { Icon, type IconName } from '../components/Icon'
import type { Nav } from '../types'

const sources: { id: string; icon: IconName; label: string }[] = [
  { id: 'cam', icon: 'cam', label: '撮る' },
  { id: 'img', icon: 'img', label: '写真' },
  { id: 'paste', icon: 'paste', label: '貼る' },
  { id: 'mic', icon: 'mic', label: '話す' },
]

// AIが読み取った結果（モック用の固定データ）
const results = [
  { id: 'event', kind: '予定', big: '1/11', title: '東京公演', sub: '東京ドーム ・ 開場 16:00 / 開演 18:00' },
  { id: 'due', kind: '締切', big: '12/20', title: 'チケット入金', sub: 'やることに追加 ・ 2日前に通知' },
  { id: 'goods', kind: 'グッズ', big: '×2', title: 'アクリルスタンド', sub: '¥1,800 ・ 欲しい物リストへ' },
]

export function Import({ go }: { go: Nav }) {
  const [source, setSource] = useState('img')
  const [picked, setPicked] = useState(() => new Set(results.map((r) => r.id)))

  const toggle = (id: string) =>
    setPicked((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  return (
    <div className="flex h-full flex-col gap-3.5 overflow-y-auto bg-navy px-5 py-6 text-white">
      <header className="flex items-center justify-between">
        <h1 className="display">取り込み</h1>
        <button onClick={() => go('home')} aria-label="閉じる" className="icon-btn bg-white/12">
          <Icon name="x" />
        </button>
      </header>

      <div className="flex gap-2">
        {sources.map((s) => (
          <button
            key={s.id}
            onClick={() => setSource(s.id)}
            aria-pressed={source === s.id}
            className={`flex h-15 flex-1 flex-col items-center justify-center gap-0.5 rounded-[18px] text-[11px] font-bold ${
              source === s.id ? 'bg-accent text-navy' : 'bg-white/12'
            }`}
          >
            <Icon name={s.icon} />
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 rounded-card bg-white/8 p-3">
        <div className="flex h-19 w-14 items-center justify-center rounded-[10px] bg-white/18">
          <Icon name="img" />
        </div>
        <div className="flex-1">
          <div className="font-bold">公式告知のスクリーンショット</div>
          <p className="text-xs text-white/80">
            {results.length}件を読み取りました。確認してください。
          </p>
        </div>
      </div>

      <ul className="flex flex-col gap-2.5">
        {results.map((r) => {
          const on = picked.has(r.id)
          return (
            <li
              key={r.id}
              className={`flex items-center gap-3 rounded-card bg-white p-3.5 text-navy transition-opacity ${
                on ? '' : 'opacity-60'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="eyebrow text-blue">{r.kind}</div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-[26px] font-extrabold tracking-[-0.02em]">{r.big}</span>
                  <span className="font-bold">{r.title}</span>
                </div>
                <div className="text-xs text-muted">{r.sub}</div>
              </div>
              <button className="h-11 rounded-full bg-mist px-3 text-xs font-bold">修正</button>
              <button
                onClick={() => toggle(r.id)}
                aria-pressed={on}
                aria-label={`${r.kind}「${r.title}」を登録する`}
                className={`flex size-11 items-center justify-center rounded-full ${
                  on ? 'bg-accent' : 'border-2 border-line text-transparent'
                }`}
              >
                <Icon name="check" />
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-auto flex flex-col gap-2.5 pt-2">
        <p className="text-center text-xs text-white/80">
          登録前の内容は保存されません。日付と金額は必ず確認してください。
        </p>
        <button
          onClick={() => go('home')}
          disabled={picked.size === 0}
          className="h-15 rounded-full bg-accent text-[17px] font-extrabold text-navy disabled:opacity-40"
        >
          {picked.size}件を登録する
        </button>
      </div>
    </div>
  )
}
