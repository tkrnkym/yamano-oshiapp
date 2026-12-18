import { Icon } from '../components/Icon'
import { Steps } from '../components/Steps'
import type { Nav } from '../types'

const tiles = [
  { label: '遠征', value: '1泊2日', sub: 'のぞみ 9:00発 ・ 宿は未予約', dark: false },
  { label: '持ち物', value: '6 / 9', sub: 'ペンライト、双眼鏡 ほか', dark: false },
  { label: '物販', value: '5点', sub: '欲しい物 ¥12,400', dark: false },
  { label: '交換', value: '2人', sub: '条件が合う相手', dark: true },
]

export function Live({ go }: { go: Nav }) {
  return (
    <div className="flex flex-col gap-3.5">
      <header className="flex items-center justify-between">
        <button onClick={() => go('home')} aria-label="戻る" className="icon-btn bg-mist">
          <Icon name="back" />
        </button>
        <button className="h-11 rounded-full bg-accent px-4 text-[13px] font-extrabold">
          当日モード
        </button>
      </header>

      <div>
        <div className="eyebrow text-blue">あと24日 ・ ハル</div>
        <h1 className="display mt-1.5">
          01.11 <span className="text-lg">Mon</span>
        </h1>
        <div className="mt-2 text-lg font-black">LIVE TOUR 2027 東京公演</div>
        <p className="text-[13px] text-muted">
          東京ドーム（キャパ 約55,000人）
          <br />
          開場 16:00 / 開演 18:00
        </p>
      </div>

      <section className="rounded-card bg-mist p-3.5">
        <div className="flex items-baseline justify-between">
          <h2 className="eyebrow">チケット</h2>
          <span className="text-xs font-bold">1塁側 2階 14列</span>
        </div>
        <Steps labels={['申込', '当選', '入金', '発券']} done={2} />
        <p className="mt-2 text-xs text-muted">入金締切は 12/20。あと2日です。</p>
      </section>

      <section className="grid grid-cols-2 gap-2.5">
        {tiles.map((t) => (
          <button
            key={t.label}
            onClick={t.label === '交換' ? () => go('trade') : undefined}
            className={`flex flex-col items-start rounded-card p-3.5 text-left ${t.dark ? 'bg-navy text-white' : 'bg-mist'}`}
          >
            <div className="eyebrow">{t.label}</div>
            <div className="mt-1.5 text-2xl font-extrabold tracking-[-0.02em]">{t.value}</div>
            <div className={`text-xs ${t.dark ? 'text-white/80' : 'text-muted'}`}>{t.sub}</div>
          </button>
        ))}
      </section>

      <a href="#" className="flex items-center gap-3 rounded-card border border-line px-3.5 py-3">
        <div className="flex-1">
          <div className="text-[11px] font-extrabold text-muted">PR ・ 宿の提案</div>
          <div className="font-bold">水道橋駅 徒歩5分 ・ 1/11 泊 ¥9,800〜</div>
        </div>
        <span className="flex size-10 items-center justify-center rounded-full bg-navy text-white">
          <Icon name="arrow" />
        </span>
      </a>

      <div className="flex items-baseline justify-between px-1">
        <span className="eyebrow">この公演の支出</span>
        <span className="text-[22px] font-extrabold tracking-[-0.02em]">¥48,200</span>
      </div>
    </div>
  )
}
