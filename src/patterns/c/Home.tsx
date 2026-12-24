import { useState, type ReactNode } from 'react'
import { Icon } from '../b/components/Icon'
import { GhostBtn, Pr, PrimaryBtn, Sheet } from '../b/components/ui'
import { daysUntil, md, mdw, sameKind } from '../b/data'
import { useStore } from '../b/store'
import { Art } from './Art'
import { FEED, TABS, type FeedItem, type TabId } from './feed'

type View = 'タイムライン' | 'ギャラリー'

/** パターンCのホーム。上にタブ、すべてタブではギャラリーのカード、その下にタイムライン */
export function Home() {
  const { tab: goTab, openSkin } = useStore()
  const [tab, setTab] = useState<TabId>('すべて')
  const [view, setView] = useState<View>('タイムライン')
  const [open, setOpen] = useState<FeedItem | null>(null)
  const [liked, setLiked] = useState<string[]>([])
  const items = FEED.filter((f) => tab === 'すべて' || f.tags.includes(tab))
  const color = TABS.find((t) => t.id === tab)!.color
  const like = (id: string) => setLiked((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))

  return (
    <div className="pb-32">
      <header className="flex items-center gap-2 px-4 pt-4 pb-3">
        <h1 className="flex-1 text-[20px] font-extrabold text-bp-strong">
          Oshi note <span aria-hidden="true">♡</span>
        </h1>
        <button onClick={openSkin} aria-label="着せ替え" className="flex size-11 items-center justify-center rounded-full bg-white text-bp-strong shadow-sm">
          <Icon name="palette" />
        </button>
        <button onClick={() => goTab('news')} aria-label="お知らせ" className="flex size-11 items-center justify-center rounded-full bg-white text-bp-ink shadow-sm">
          <Icon name="bell" />
        </button>
      </header>

      {/* スマートニュースのような色つきのタブ。選んだタブの色で下に線を引く */}
      <div className="sticky top-0 z-20 bg-bp-bg/95 backdrop-blur">
        <div role="tablist" aria-label="表示する推しと種類" className="flex gap-1 overflow-x-auto px-3 pt-1">
          {TABS.map((t) => {
            const on = t.id === tab
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => setTab(t.id)}
                className={`shrink-0 rounded-t-xl px-4 text-[15px] font-extrabold whitespace-nowrap text-white transition-all ${on ? 'h-11' : 'mt-1.5 h-[38px] opacity-80'}`}
                style={{ background: t.color }}
              >
                {t.id}
              </button>
            )
          })}
        </div>
        <div className="h-1" style={{ background: color }} />
      </div>

      {tab === 'すべて' && <Gallery />}

      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <h2 className="text-[15px] font-extrabold">{tab === 'すべて' ? 'あなたへのお知らせ' : `${tab}の情報`}</h2>
        <div role="group" aria-label="表示の切り替え" className="flex rounded-full bg-white p-0.5 shadow-sm">
          {(['タイムライン', 'ギャラリー'] as const).map((v) => (
            <button
              key={v}
              aria-pressed={view === v}
              aria-label={v}
              onClick={() => setView(v)}
              className={`flex size-9 items-center justify-center rounded-full ${view === v ? 'bg-bp-strong text-white' : 'text-bp-sub'}`}
            >
              <Icon name={v === 'タイムライン' ? 'list' : 'grid'} size={18} />
            </button>
          ))}
        </div>
      </div>

      {view === 'タイムライン' ? (
        <ul className="divide-y divide-bp-line border-y border-bp-line bg-white">
          {items.map((f) => (
            <li key={f.id}>
              <Row f={f} liked={liked.includes(f.id)} onLike={() => like(f.id)} onOpen={() => setOpen(f)} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-2 gap-2.5 px-4">
          {items.map((f) => (
            <li key={f.id}>
              <button onClick={() => setOpen(f)} className="block w-full overflow-hidden rounded-2xl bg-white text-left shadow-sm">
                <Art kind={f.art.kind} color={f.art.color} label={f.art.label} className="block aspect-[4/3] w-full" />
                <span className="block p-2.5">
                  <span className="line-clamp-3 text-[13px] leading-snug font-bold">{f.title}</span>
                  <span className="mt-1 block truncate text-[11px] text-bp-sub">
                    {f.kind === '広告' ? '広告' : f.source}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && <Detail f={open} onClose={() => setOpen(null)} />}
    </div>
  )
}

function Badge({ f }: { f: FeedItem }) {
  if (f.kind === '広告') return <Pr />
  const cls =
    f.kind === 'AIまとめ'
      ? 'bg-bp-soft text-bp-strong'
      : f.kind === '公式'
        ? 'bg-[#E3E4FB] text-[#4F53C4]'
        : 'bg-[#FDF0E1] text-[#8A4A00]'
  return (
    <span className={`flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11px] font-bold ${cls}`}>
      {f.kind === 'AIまとめ' && <Icon name="sparkle" size={12} stroke={2.4} />}
      {f.kind}
    </span>
  )
}

/** タイムラインの1行。見出しは左、サムネイルは右（スマートニュースの並び） */
function Row({ f, liked, onLike, onOpen }: { f: FeedItem; liked: boolean; onLike: () => void; onOpen: () => void }) {
  return (
    <div className="flex gap-3 px-4 py-3.5">
      <button onClick={onOpen} className="flex min-w-0 flex-1 flex-col text-left">
        <span className="mb-1.5 flex flex-wrap items-center gap-1">
          <Badge f={f} />
        </span>
        <span className="line-clamp-4 text-[16px] leading-[1.45] font-bold">{f.title}</span>
        <span className="mt-auto pt-2 text-[12px] text-bp-sub">
          {f.source}
          {f.time && ` ・ ${f.time}`}
        </span>
      </button>
      <div className="flex w-[38%] shrink-0 flex-col items-end gap-1.5">
        <button onClick={onOpen} className="block w-full overflow-hidden rounded-lg" tabIndex={-1} aria-hidden="true">
          <Art kind={f.art.kind} color={f.art.color} label={f.art.label} className="block aspect-[4/3] w-full" />
        </button>
        {f.likes !== undefined && (
          <button onClick={onLike} aria-pressed={liked} aria-label="いいね" className={`flex h-8 items-center gap-1 rounded-full px-2 text-[12px] font-bold ${liked ? 'text-bp-strong' : 'text-bp-sub'}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4z" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" />
            </svg>
            {f.likes + (liked ? 1 : 0)}
          </button>
        )}
      </div>
    </div>
  )
}

/** すべてタブの最初に並ぶカード。横にスクロールする */
function Gallery() {
  const { data, go, setSheet } = useStore()
  const live = data.events.find((e) => e.type === 'ライブ' && daysUntil(e.date) >= 0)
  const recs = data.listings.filter(
    (l) => !l.mine && !l.matched && data.wants.some((w) => sameKind(w, l.give)) && data.goods.some((g) => g.status === 'own' && sameKind(g, l.want)),
  ).length
  const card = (key: string, onClick: () => void, cls: string, children: ReactNode) => (
    <button key={key} onClick={onClick} className={`flex h-[164px] w-[136px] shrink-0 flex-col overflow-hidden rounded-[18px] p-3 text-left shadow-sm ${cls}`}>
      {children}
    </button>
  )
  return (
    <div className="-mb-1 flex gap-2.5 overflow-x-auto px-4 pt-3 pb-1" aria-label="ピックアップ">
      {live &&
        card(
          'live',
          () => setSheet({ kind: 'event', id: live.id }),
          'bg-gradient-to-br from-bp-strong via-bp-strong to-bp text-white',
          <>
            <span className="text-[11px] font-bold">次のライブまで</span>
            <span className="mt-1 text-[13px] font-bold">
              あと<span className="text-[40px] leading-none font-extrabold">{daysUntil(live.date)}</span>日
            </span>
            <span className="mt-auto line-clamp-2 text-[12px] leading-tight font-bold">{live.place}</span>
            <span className="text-[11px]">{mdw(live.date)}</span>
          </>,
        )}
      {card(
        'deadline',
        () => go('calendar', '2026-12-25'),
        'bg-white',
        <>
          <span className="text-[12px] font-extrabold text-bp-sub">締切</span>
          <span className="mt-1 text-[13px] leading-snug font-bold">ソラ 誕生日グッズの受注</span>
          <span className="mt-auto text-[28px] leading-none font-extrabold text-[#B4541A]">
            あと{daysUntil('2026-12-25')}
            <span className="text-[13px]">日</span>
          </span>
          <span className="text-[11px] text-bp-sub">{md('2026-12-25')} 23:59 まで</span>
        </>,
      )}
      {card(
        'venue',
        () => go('venue', 'tokyo-dome'),
        'bg-white',
        <>
          <span className="text-[12px] font-extrabold text-bp-sub">会場</span>
          <span className="mt-2 flex size-11 items-center justify-center rounded-full bg-[#E2F0FB] text-[#2F74C0]">
            <Icon name="train" />
          </span>
          <span className="mt-auto text-[14px] font-bold">東京ドーム</span>
          <span className="text-[11px] text-bp-sub">水道橋駅 徒歩 約5分</span>
        </>,
      )}
      {card(
        'trade',
        () => go('trade'),
        'bg-white',
        <>
          <span className="text-[12px] font-extrabold text-bp-sub">交換</span>
          <span className="mt-1 text-[13px] leading-snug font-bold">条件の合う相手</span>
          <span className="mt-auto text-[36px] leading-none font-extrabold text-bp-strong">
            {recs}
            <span className="text-[13px]">人</span>
          </span>
          <span className="text-[11px] text-bp-sub">欲しいグッズを持っています</span>
        </>,
      )}
      {card(
        'memory',
        () => go('record'),
        'bg-[#1E1A2B] text-white',
        <>
          <span className="text-[12px] font-extrabold">1年前の今日</span>
          <span className="mt-auto text-[13px] leading-snug font-bold">LUMINA LIVE 2025 WINTER</span>
          <span className="text-[11px] opacity-90">思い出を見る →</span>
        </>,
      )}
    </div>
  )
}

/** 記事の詳細。AIが集めた予定は、確認してからカレンダーに入れる */
function Detail({ f, onClose }: { f: FeedItem; onClose: () => void }) {
  const { data, update, notify, go } = useStore()
  const added = f.event ? data.events.some((e) => e.title === f.event!.title) : false
  const addEvent = () => {
    const e = f.event!
    update((d) => ({ ...d, events: [...d.events, { id: `ev-${f.id}`, ...e }].sort((a, b) => a.date.localeCompare(b.date)) }))
    notify(`${mdw(e.date)} の予定をカレンダーに追加しました`)
  }
  return (
    <Sheet title={f.kind === '広告' ? '広告' : f.kind} onClose={onClose}>
      <Art kind={f.art.kind} color={f.art.color} label={f.art.label} className="block aspect-[16/9] w-full rounded-2xl" />
      <p className="mt-3 text-[17px] leading-snug font-extrabold">{f.title}</p>
      <p className="mt-1 flex items-center gap-1.5 text-[12px] text-bp-sub">
        {f.kind === '広告' && <Pr />}
        {f.source}
        {f.time && ` ・ ${f.time}`}
      </p>
      {f.summary && (
        <div className="mt-4 rounded-2xl bg-bp-bg p-3.5">
          {f.kind === 'AIまとめ' && (
            <p className="mb-1.5 flex items-center gap-1 text-[12px] font-bold text-bp-strong">
              <Icon name="sparkle" size={14} stroke={2.4} /> AIの要約
            </p>
          )}
          <ul className="space-y-1 text-[14px]">
            {f.summary.map((s) => (
              <li key={s} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-bp" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] text-bp-sub">公式の情報をもとにしたモックです。実際は出典の投稿で確認してください</p>
        </div>
      )}
      <div className="mt-5 space-y-2.5">
        {f.event && (
          <>
            <div className="rounded-2xl border border-bp-line p-3 text-[13px]">
              <p className="font-bold">{f.event.title}</p>
              <p className="text-bp-sub">
                {mdw(f.event.date)} ・ {f.event.time} ・ {f.event.place}
              </p>
            </div>
            <PrimaryBtn onClick={addEvent} disabled={added}>
              <Icon name={added ? 'check' : 'calendar'} size={18} />
              {added ? 'カレンダーに追加済み' : 'この内容でカレンダーに追加'}
            </PrimaryBtn>
          </>
        )}
        {f.to && (
          <GhostBtn className="w-full" onClick={() => go(f.to!.name, f.to!.param)}>
            {f.kind === '広告' ? '詳しく見る' : f.kind === 'みんなの記録' ? 'みんなのレポで読む' : f.kind === 'あなたの記録' ? '記録を開く' : 'グッズ管理を開く'}
          </GhostBtn>
        )}
      </div>
    </Sheet>
  )
}
