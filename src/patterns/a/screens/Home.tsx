import { Icon } from '../components/Icon'
import { OSHI, type Nav } from '../types'

const todos = [
  { date: '12/20', title: 'チケット入金締切', sub: 'LIVE TOUR 2027 東京公演', tag: 'あと2日', hot: true },
  { date: '12/24', title: 'FC先行 申込締切', sub: 'ミナト 春の単独公演', tag: 'あと6日', hot: false },
  { date: '12/27', title: '受注グッズ 到着予定', sub: 'アクリルスタンド ほか2点', tag: '届く予定', hot: false },
]

const stats = [
  { n: '128', unit: '点', label: 'グッズ' },
  { n: '86', unit: '%', label: 'コンプ率' },
  { n: '3', unit: '件', label: '交換中' },
]

type Props = { go: Nav; oshiId: string; setOshiId: (id: string) => void }

export function Home({ go, oshiId, setOshiId }: Props) {
  return (
    <div className="flex flex-col gap-4.5">
      <header className="flex items-center justify-between">
        <div className="flex gap-1.5">
          {OSHI.map((o) => (
            <button
              key={o.id}
              onClick={() => setOshiId(o.id)}
              aria-pressed={oshiId === o.id}
              className={`chip ${oshiId === o.id ? 'bg-navy text-white' : 'bg-mist text-navy'}`}
            >
              {o.name}
            </button>
          ))}
        </div>
        <button aria-label="マイページ" className="icon-btn bg-mist font-extrabold">
          M
        </button>
      </header>

      <button
        onClick={() => go('live')}
        className="relative rounded-hero bg-navy p-5.5 text-left text-white"
      >
        <div className="eyebrow text-accent">Next Live</div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-[104px] leading-[0.9] font-extrabold tracking-[-0.04em]">24</span>
          <span className="text-xl font-extrabold uppercase">Days</span>
        </div>
        <h1 className="mt-3.5 mb-1 text-xl font-black">LIVE TOUR 2027 東京公演</h1>
        <p className="text-[13px] text-white/80">
          1/11（月・祝）開場 16:00 / 開演 18:00 ・ 東京ドーム
        </p>
        <span className="absolute top-5 right-5 flex size-12 items-center justify-center rounded-full bg-accent text-navy">
          <Icon name="arrow" />
        </span>
      </button>

      <section>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="eyebrow">やること</h2>
          <button onClick={() => go('live')} className="text-xs font-bold text-blue">
            すべて見る
          </button>
        </div>
        <ul className="rounded-card bg-mist py-1">
          {todos.map((t) => (
            <li key={t.title} className="flex items-center gap-3 px-3.5 py-2.5">
              <div className="w-12 text-[17px] font-extrabold tracking-[-0.02em]">{t.date}</div>
              <div className="min-w-0 flex-1">
                <div className="font-bold">{t.title}</div>
                <div className="text-xs text-muted">{t.sub}</div>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  t.hot ? 'bg-accent' : 'bg-white'
                }`}
              >
                {t.tag}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex gap-3 px-1">
        {stats.map((s) => (
          <div key={s.label} className="flex-1">
            <div className="text-[38px] leading-none font-extrabold tracking-[-0.03em]">
              {s.n}
              <span className="text-base">{s.unit}</span>
            </div>
            <div className="mt-1 text-xs text-muted">{s.label}</div>
          </div>
        ))}
      </section>
    </div>
  )
}
