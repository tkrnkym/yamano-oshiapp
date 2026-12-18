import { useState } from 'react'
import { GoodsArt } from '../components/GoodsArt'
import { Icon } from '../components/Icon'
import { Card, Chips, Field, GhostBtn, PrimaryBtn, Segment, Sheet, SubHeader } from '../components/ui'
import { ago, GROUP, itemLabel, KINDS, memberColor, MEMBERS, sameKind, TRADE_STEPS, type Data, type Item, type Listing, type Trade as TradeT } from '../data'
import { useStore } from '../store'

const TABS = ['おすすめ', '新着', '条件検索', 'マイ交換'] as const
type TabName = (typeof TABS)[number]

/** 自分の欲しいものを出していて、相手の欲しいものを自分が持っている投稿 */
function recommended(d: Data) {
  return d.listings.filter(
    (l) => !l.mine && !l.matched && d.wants.some((w) => sameKind(w, l.give)) && d.goods.some((g) => g.status === 'own' && sameKind(g, l.want)),
  )
}

export function Trade() {
  const { route, data } = useStore()
  const [tab, setTab] = useState<TabName>((TABS as readonly string[]).includes(route.param ?? '') ? (route.param as TabName) : 'おすすめ')
  const [matching, setMatching] = useState<Listing | null>(null)
  return (
    <div className="pb-32">
      <SubHeader title="交換マッチング" />
      <div className="px-5">
        <Segment items={TABS} value={tab} onChange={setTab} label="交換の表示" />
        <div className="mt-4">
          {tab === 'おすすめ' && <Recommend list={recommended(data)} onMatch={setMatching} />}
          {tab === '新着' && <Timeline list={data.listings} onMatch={setMatching} />}
          {tab === '条件検索' && <Search list={data.listings} onMatch={setMatching} />}
          {tab === 'マイ交換' && <Mine />}
        </div>
      </div>
      {matching && <MatchSheet l={matching} onClose={() => setMatching(null)} onDone={() => { setMatching(null); setTab('マイ交換') }} />}
    </div>
  )
}

function Recommend({ list, onMatch }: { list: Listing[]; onMatch: (l: Listing) => void }) {
  const kinds = ['すべて', ...Array.from(new Set(list.map((l) => l.give.kind)))]
  const [k, setK] = useState('すべて')
  const shown = list.filter((l) => k === 'すべて' || l.give.kind === k)
  return (
    <>
      <p className="mb-3 text-[13px] text-bp-sub">あなたの「欲しい」と「持っている」から条件が合う相手です</p>
      <Chips items={kinds} value={k} onChange={setK} label="種類で絞り込む" />
      <div className="mt-3 space-y-3">
        {shown.length === 0 && <Empty text="今は条件の合う相手がいません" />}
        {shown.map((l) => (
          <ListingCard key={l.id} l={l} onMatch={onMatch} fit />
        ))}
      </div>
    </>
  )
}

/** 資料の「タイム欄」。激求PRの投稿を上に出す */
function Timeline({ list, onMatch }: { list: Listing[]; onMatch: (l: Listing) => void }) {
  const sorted = [...list].filter((l) => !l.matched).sort((a, b) => Number(!!b.boost) - Number(!!a.boost) || a.ago - b.ago)
  return (
    <div className="space-y-3">
      {sorted.map((l) => (
        <ListingCard key={l.id} l={l} onMatch={onMatch} />
      ))}
    </div>
  )
}

function Search({ list, onMatch }: { list: Listing[]; onMatch: (l: Listing) => void }) {
  const [oshi, setOshi] = useState('すべて')
  const [kind, setKind] = useState('すべて')
  const [method, setMethod] = useState('すべて')
  const hit = list.filter(
    (l) =>
      !l.mine &&
      !l.matched &&
      (oshi === 'すべて' || l.give.oshi === oshi) &&
      (kind === 'すべて' || l.give.kind === kind) &&
      (method === 'すべて' || l.method === method),
  )
  return (
    <>
      <p className="mb-1.5 text-[12px] font-bold text-bp-sub">推し</p>
      <Chips items={['すべて', ...MEMBERS.map((m) => m.name).filter((n) => n !== GROUP)]} value={oshi} onChange={setOshi} label="推し" />
      <p className="mt-3 mb-1.5 text-[12px] font-bold text-bp-sub">種類</p>
      <Chips items={['すべて', ...KINDS.map((k) => k.kind)]} value={kind} onChange={setKind} label="種類" />
      <p className="mt-3 mb-1.5 text-[12px] font-bold text-bp-sub">受け渡し</p>
      <Chips items={['すべて', '会場手渡し', '郵送']} value={method} onChange={setMethod} label="受け渡し方法" />
      <p className="mt-4 mb-2 text-[13px] font-bold">{hit.length}件</p>
      <div className="space-y-3">
        {hit.length === 0 && <Empty text="条件に合う投稿はありません" />}
        {hit.map((l) => (
          <ListingCard key={l.id} l={l} onMatch={onMatch} />
        ))}
      </div>
    </>
  )
}

function Mine() {
  const { data } = useStore()
  const mine = data.listings.filter((l) => l.mine)
  const active = data.trades.filter((t) => t.step < 4)
  const done = data.trades.filter((t) => t.step >= 4)
  return (
    <>
      <h3 className="mb-2 text-[14px] font-extrabold">取引中（{active.length}）</h3>
      <div className="space-y-3">
        {active.length === 0 && <Empty text="取引中の交換はありません" />}
        {active.map((t) => (
          <TradeCard key={t.id} t={t} />
        ))}
      </div>
      <h3 className="mt-6 mb-2 text-[14px] font-extrabold">募集中（{mine.length}）</h3>
      <div className="space-y-3">
        {mine.length === 0 && <Empty text="グッズ管理でチェックを入れると、ここに載ります" />}
        {mine.map((l) => (
          <ListingCard key={l.id} l={l} />
        ))}
      </div>
      {done.length > 0 && (
        <>
          <h3 className="mt-6 mb-2 text-[14px] font-extrabold">完了（{done.length}）</h3>
          <div className="space-y-3">
            {done.map((t) => (
              <TradeCard key={t.id} t={t} />
            ))}
          </div>
        </>
      )}
    </>
  )
}

function Swap({ give, want, giveLabel, wantLabel }: { give: Item; want: Item; giveLabel: string; wantLabel: string }) {
  return (
    <div className="mt-3 flex items-center gap-2">
      <ItemBox item={give} label={giveLabel} />
      <Icon name="swap" className="shrink-0 text-bp-sub" />
      <ItemBox item={want} label={wantLabel} />
    </div>
  )
}

function ItemBox({ item, label }: { item: Item; label: string }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl bg-bp-bg p-2">
      <GoodsArt kind={item.kind} color={memberColor(item.oshi)} size={40} />
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-bp-sub">{label}</p>
        <p className="text-[12px] leading-tight font-bold">{itemLabel(item)}</p>
      </div>
    </div>
  )
}

function ListingCard({ l, onMatch, fit }: { l: Listing; onMatch?: (l: Listing) => void; fit?: boolean }) {
  return (
    <Card className={l.boost ? 'ring-2 ring-[#F5C542]' : ''}>
      <div className="flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-full bg-bp-soft text-[13px] font-extrabold text-bp-strong">{l.user[0]}</span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-[14px] font-bold">
            {l.user}
            {l.verified && (
              <span className="flex items-center text-[#17705D]" title="本人確認済み">
                <Icon name="shield" size={15} />
                <span className="sr-only">本人確認済み</span>
              </span>
            )}
          </p>
          <p className="text-[11px] text-bp-sub">
            ★{l.rating.toFixed(1)} ・ 取引{l.deals}回 ・ {ago(l.ago)}
          </p>
        </div>
        {l.boost && <span className="rounded-full bg-[#FFE7A3] px-2 py-0.5 text-[11px] font-extrabold text-[#7A4F00]">激求PR</span>}
        {fit && !l.boost && <span className="rounded-full bg-bp-soft px-2 py-0.5 text-[11px] font-extrabold text-bp-strong">条件一致</span>}
      </div>
      <Swap give={l.give} want={l.want} giveLabel={l.mine ? 'あなたが出す' : '譲ります'} wantLabel="求めています" />
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[12px] font-bold text-bp-sub">{l.method}</span>
        {l.mine ? (
          <span className="rounded-full bg-[#FCD9E4] px-3 py-1 text-[12px] font-bold text-[#B42A56]">募集中</span>
        ) : (
          onMatch && (
            <button onClick={() => onMatch(l)} className="h-10 rounded-full bg-bp-strong px-5 text-[14px] font-extrabold text-white">
              マッチ！
            </button>
          )
        )}
      </div>
    </Card>
  )
}

const WHEN = ['1/11（月・祝）開場前 15:00', '1/11（月・祝）終演後 21:30', '1/24（日）開場前 14:00']
const WHERE = ['東京ドーム 22ゲート付近', '水道橋駅 西口改札前', '京セラドーム大阪 9ゲート付近']

/** マッチ！から申し込みまで。日時と場所は定型の選択肢から選ぶ */
function MatchSheet({ l, onClose, onDone }: { l: Listing; onClose: () => void; onDone: () => void }) {
  const { data, update, notify } = useStore()
  const mine = data.goods.find((g) => g.status === 'own' && sameKind(g, l.want))
  const [when, setWhen] = useState(0)
  const [where, setWhere] = useState(0)
  const hand = l.method === '会場手渡し'
  const apply = () => {
    const t: TradeT = {
      id: `t-${Date.now()}`,
      partner: l.user,
      give: mine ? { kind: mine.kind, oshi: mine.oshi, name: mine.name } : l.want,
      want: l.give,
      method: l.method,
      when: hand ? WHEN[when] : '発送：3日以内',
      where: hand ? WHERE[where] : '匿名配送（モック）',
      step: 2,
      goodsId: mine?.id,
    }
    update((d) => ({
      ...d,
      trades: [t, ...d.trades],
      listings: d.listings.map((x) => (x.id === l.id ? { ...x, matched: true } : x)),
      goods: d.goods.map((g) => (g.id === mine?.id ? { ...g, status: 'trading' } : g)),
    }))
    notify(`${l.user}とマッチしました。取引中に移りました`)
    onDone()
  }
  return (
    <Sheet title="マッチ！" onClose={onClose}>
      <p className="text-[14px]">
        <b>{l.user}</b>に交換を申し込みます
      </p>
      <Swap give={l.want} want={l.give} giveLabel="あなたが出す" wantLabel="受け取る" />
      {!mine && <p className="mt-2 text-[12px] font-bold text-[#B42A56]">求められているグッズがグッズ管理にありません</p>}
      <div className="mt-5">
        {hand ? (
          <>
            <Field label="日時">
              <Options items={WHEN} value={when} onChange={setWhen} />
            </Field>
            <Field label="場所">
              <Options items={WHERE} value={where} onChange={setWhere} />
            </Field>
          </>
        ) : (
          <p className="mb-4 rounded-2xl bg-bp-bg p-3 text-[13px]">郵送は匿名配送で、3日以内に発送します（モック）</p>
        )}
      </div>
      <p className="mb-4 text-[12px] text-bp-sub">やり取りは定型メッセージのみです。個人の連絡先は交換しません。</p>
      <PrimaryBtn onClick={apply} disabled={!mine}>
        申し込む
      </PrimaryBtn>
    </Sheet>
  )
}

function Options({ items, value, onChange }: { items: string[]; value: number; onChange: (i: number) => void }) {
  return (
    <div className="space-y-2">
      {items.map((it, i) => (
        <button
          key={it}
          onClick={() => onChange(i)}
          aria-pressed={i === value}
          className={`flex h-11 w-full items-center rounded-2xl border px-4 text-left text-[14px] font-bold ${
            i === value ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white'
          }`}
        >
          {it}
        </button>
      ))}
    </div>
  )
}

const MESSAGES = ['向かっています', '到着しました', '少し遅れます', '目印は推し色のリボンです']

function TradeCard({ t }: { t: TradeT }) {
  const { update, notify } = useStore()
  const [rating, setRating] = useState(false)
  const done = t.step >= 4
  const receive = () => {
    update((d) => ({ ...d, trades: d.trades.map((x) => (x.id === t.id ? { ...x, step: 3 } : x)) }))
    setRating(true)
  }
  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-bold">{t.partner}との交換</p>
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${done ? 'bg-[#D7F3EC] text-[#17705D]' : 'bg-[#E3E4FB] text-[#4F53C4]'}`}>
          {done ? '完了' : '取引中'}
        </span>
      </div>
      <Swap give={t.give} want={t.want} giveLabel="あなたが出す" wantLabel="受け取る" />
      <ol className="mt-4 flex items-start" aria-label="取引の進み具合">
        {TRADE_STEPS.map((s, i) => {
          const on = i < t.step
          return (
            <li key={s} className="flex flex-1 flex-col items-center gap-1" aria-current={i === t.step ? 'step' : undefined}>
              <span className="flex w-full items-center">
                <span className={`h-0.5 flex-1 ${i === 0 ? 'opacity-0' : on ? 'bg-bp-strong' : 'bg-bp-line'}`} />
                <span
                  className={`flex size-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    on ? 'bg-bp-strong text-white' : 'border-2 border-bp-line bg-white text-bp-sub'
                  }`}
                >
                  {on ? <Icon name="check" size={14} stroke={3} /> : i + 1}
                </span>
                <span className={`h-0.5 flex-1 ${i === TRADE_STEPS.length - 1 ? 'opacity-0' : i < t.step - 1 ? 'bg-bp-strong' : 'bg-bp-line'}`} />
              </span>
              <span className={`text-[11px] font-bold ${on ? 'text-bp-strong' : 'text-bp-sub'}`}>{s}</span>
            </li>
          )
        })}
      </ol>
      {!done && (
        <>
          <div className="mt-3 rounded-2xl bg-bp-bg p-3 text-[13px]">
            <p className="flex items-center gap-1.5 font-bold">
              <Icon name="clock" size={16} /> {t.when}
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-bold">
              <Icon name="pin" size={16} /> {t.where}
            </p>
          </div>
          <p className="mt-3 mb-1.5 text-[12px] font-bold text-bp-sub">定型メッセージ</p>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            {MESSAGES.map((m) => (
              <button
                key={m}
                onClick={() => notify(`「${m}」を送りました`)}
                className="h-9 shrink-0 rounded-full border border-bp-line bg-white px-3 text-[12px] font-bold"
              >
                {m}
              </button>
            ))}
          </div>
          <div className="mt-3 flex gap-2">
            <GhostBtn className="flex-1" onClick={() => notify('通報を受け付けました（モック）')}>
              困ったとき
            </GhostBtn>
            <button onClick={receive} className="h-11 flex-[1.4] rounded-full bg-bp-strong text-[14px] font-extrabold text-white">
              受け取った
            </button>
          </div>
        </>
      )}
      {rating && <RateSheet t={t} onClose={() => setRating(false)} />}
    </Card>
  )
}

/** 受け取り後の評価。完了でグッズ管理にも反映する */
function RateSheet({ t, onClose }: { t: TradeT; onClose: () => void }) {
  const { update, notify } = useStore()
  const [star, setStar] = useState(5)
  const finish = () => {
    update((d) => ({
      ...d,
      trades: d.trades.map((x) => (x.id === t.id ? { ...x, step: 4 } : x)),
      wants: d.wants.filter((w) => !sameKind(w, t.want)),
      goods: [
        ...d.goods
          .map((g) => (g.id === t.goodsId ? { ...g, count: g.count - 1, status: 'own' as const } : g))
          .filter((g) => g.count > 0),
        { id: `g-${t.id}`, ...t.want, series: '交換で入手', count: 1, status: 'own' as const },
      ],
    }))
    notify('交換が完了しました。グッズ管理に追加しました')
    onClose()
  }
  return (
    <Sheet title={`${t.partner}を評価`} onClose={onClose}>
      <p className="text-[14px]">受け渡しはスムーズでしたか？</p>
      <div className="my-5 flex justify-center gap-2" role="radiogroup" aria-label="評価">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} role="radio" aria-checked={star === n} aria-label={`${n}点`} onClick={() => setStar(n)} className={n <= star ? 'text-[#E0A100]' : 'text-bp-line'}>
            <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 4.5 2.3 4.7 5.2.8-3.8 3.6.9 5.1-4.6-2.4-4.6 2.4.9-5.1L4.5 10l5.2-.8z" fill="currentColor" />
            </svg>
          </button>
        ))}
      </div>
      <PrimaryBtn onClick={finish}>評価して完了する</PrimaryBtn>
    </Sheet>
  )
}

function Empty({ text }: { text: string }) {
  return <Card className="text-center text-[13px] text-bp-sub">{text}</Card>
}
