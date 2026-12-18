import { Icon } from '../components/Icon'
import { Card, SectionTitle, Tag } from '../components/ui'
import { daysUntil, GROUP, mdw, TODAY } from '../data'
import { useStore } from '../store'
import { TILES } from './tiles'


export function Home() {
  const { data, go, tab, setSheet } = useStore()
  const upcoming = data.events.filter((e) => daysUntil(e.date) >= 0)
  const nextLive = upcoming.find((e) => e.type === 'ライブ')
  return (
    <div className="px-5 pb-32">
      <header className="flex items-center justify-between pt-5 pb-2">
        <div>
          <p className="text-[12px] font-bold text-bp-sub">{GROUP} ・ ハル推し</p>
          <h1 className="text-[22px] font-extrabold text-bp-strong">
            Oshi note <span aria-hidden="true">♡</span>
          </h1>
        </div>
        <button onClick={() => tab('news')} aria-label="お知らせ" className="flex size-11 items-center justify-center rounded-full bg-white text-bp-ink shadow-sm">
          <Icon name="bell" />
        </button>
      </header>

      {nextLive && (
        <button
          onClick={() => setSheet({ kind: 'event', id: nextLive.id })}
          className="relative mt-2 block w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#F27BA0] to-[#D6336A] p-5 text-left text-white"
        >
          <Deco />
          <p className="relative text-[13px] font-bold">次のライブまで</p>
          <p className="relative mt-1 flex items-baseline gap-1">
            <span className="text-[15px] font-bold">あと</span>
            <span className="text-[52px] leading-none font-extrabold">{daysUntil(nextLive.date)}</span>
            <span className="text-[17px] font-bold">日</span>
          </p>
          <p className="relative mt-3 text-[14px] font-bold">{nextLive.title}</p>
          <p className="relative text-[12px] opacity-95">
            {mdw(nextLive.date)} ・ {nextLive.place}
          </p>
        </button>
      )}

      <div className="mt-5 grid grid-cols-3 gap-3">
        {TILES.map((t) => (
          <button
            key={t.name}
            onClick={() => go(t.name)}
            className="flex aspect-square flex-col items-center justify-center gap-2 rounded-[22px] text-[12px] font-bold"
            style={{ background: t.bg }}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-white" style={{ color: t.fg }}>
              <Icon name={t.icon} size={26} />
            </span>
            {t.label}
          </button>
        ))}
      </div>

      <SectionTitle
        action={
          <button onClick={() => tab('calendar')} className="text-[13px] font-bold text-bp-strong">
            すべて見る
          </button>
        }
      >
        直近の予定
      </SectionTitle>
      <Card className="p-0">
        <ul className="divide-y divide-bp-line">
          {upcoming.slice(0, 3).map((e) => (
            <li key={e.id}>
              <button onClick={() => setSheet({ kind: 'event', id: e.id })} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                <span className="w-12 shrink-0 text-[13px] leading-tight font-extrabold whitespace-pre-line text-bp-strong">{mdw(e.date).replace(' ', '\n')}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-bold">{e.title}</span>
                  <span className="block text-[12px] text-bp-sub">{e.place}</span>
                </span>
                <Tag type={e.type} />
              </button>
            </li>
          ))}
        </ul>
      </Card>
      <p className="mt-3 text-center text-[11px] text-bp-sub">
        今日 {TODAY.getMonth() + 1}/{TODAY.getDate()} ・ モックのため日付は固定です
      </p>
    </div>
  )
}

function Deco() {
  return (
    <svg className="absolute -top-3 -right-3 opacity-30" width="150" height="130" viewBox="0 0 150 130" aria-hidden="true">
      <path d="M95 30c8-14 30-10 30 6 0 16-30 32-30 32S65 52 65 36c0-16 22-20 30-6z" fill="#fff" />
      <path d="M40 80l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff" />
      <circle cx="130" cy="95" r="6" fill="#fff" />
    </svg>
  )
}
