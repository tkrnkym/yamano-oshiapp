import { useState } from 'react'
import { GoodsArt } from '../components/GoodsArt'
import { Icon } from '../components/Icon'
import { Card, Chips, Field, PrimaryBtn, Sheet, SubHeader } from '../components/ui'
import { inputCls } from '../components/styles'
import { itemLabel, KINDS, memberColor, MEMBERS, type Goods as GoodsT, type Item, type Kind, type Listing, type Method } from '../data'
import { useStore } from '../store'

const STATUS_LABEL = { own: '所持', listed: '募集中', trading: '取引中' } as const
const STATUS_CLS = {
  own: 'bg-bp-bg text-bp-sub',
  listed: 'bg-[#FCD9E4] text-[#B42A56]',
  trading: 'bg-[#E3E4FB] text-[#4F53C4]',
} as const

export function Goods() {
  const { route, data } = useStore()
  // param は「種類」または「種類:select」（＋メニューの交換から来たとき）
  const [kind, mode] = (route.param ?? '').split(':') as [Kind | '', string?]
  if (route.param === 'new') return <GoodsTop data={data.goods} adding />
  return kind ? <GoodsList kind={kind} select={mode === 'select'} /> : <GoodsTop data={data.goods} />
}

/** 資料 p.13 のとおり、まず種類別のカードを並べる */
function GoodsTop({ data, adding: initial = false }: { data: GoodsT[]; adding?: boolean }) {
  const { go } = useStore()
  const [adding, setAdding] = useState(initial)
  const total = data.reduce((n, g) => n + g.count, 0)
  return (
    <div className="pb-32">
      <SubHeader
        title="グッズ管理"
        right={
          <button onClick={() => setAdding(true)} className="mr-2 flex h-9 items-center gap-1 rounded-full bg-bp-strong px-3.5 text-[13px] font-bold text-white">
            <Icon name="plus" size={16} stroke={2.6} /> 登録
          </button>
        }
      />
      <div className="px-5">
        <p className="text-[13px] text-bp-sub">登録しているグッズ {total}点</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {KINDS.map((k) => {
            const list = data.filter((g) => g.kind === k.kind)
            const n = list.reduce((s, g) => s + g.count, 0)
            const color = memberColor(list[0]?.oshi ?? 'ハル')
            return (
              <button key={k.kind} onClick={() => go('goods', k.kind)} className="text-left">
                <Card className="flex flex-col items-start gap-3">
                  <GoodsArt kind={k.kind} color={color} size={64} />
                  <span>
                    <span className="block text-[14px] font-bold">{k.label}</span>
                    <span className="text-[22px] font-extrabold text-bp-strong">{n}</span>
                    <span className="ml-0.5 text-[12px] font-bold text-bp-sub">{k.unit}</span>
                  </span>
                </Card>
              </button>
            )
          })}
        </div>
        <button onClick={() => go('trade')} className="mt-4 block w-full text-left">
          <Card className="flex items-center gap-3 bg-gradient-to-r from-[#FCE3EA] to-[#EEE6FB]">
            <span className="flex size-11 items-center justify-center rounded-full bg-white text-bp-strong">
              <Icon name="swap" />
            </span>
            <span className="flex-1">
              <span className="block text-[14px] font-extrabold">交換マッチング</span>
              <span className="text-[12px] text-bp-sub">欲しいグッズと交換できる相手を探す</span>
            </span>
            <Icon name="next" className="text-bp-sub" />
          </Card>
        </button>
      </div>
      {adding && <AddGoods onClose={() => setAdding(false)} />}
    </div>
  )
}

function GoodsList({ kind, select = false }: { kind: Kind; select?: boolean }) {
  const { data, update } = useStore()
  const meta = KINDS.find((k) => k.kind === kind)!
  const oshis = ['すべて', ...Array.from(new Set(data.goods.filter((g) => g.kind === kind).map((g) => g.oshi)))] as const
  const [oshi, setOshi] = useState<string>('すべて')
  const [selecting, setSelecting] = useState(select)
  const [picked, setPicked] = useState<string[]>([])
  const [posting, setPosting] = useState(false)
  const list = data.goods.filter((g) => g.kind === kind && (oshi === 'すべて' || g.oshi === oshi))

  const toggleLike = (id: string) =>
    update((d) => ({ ...d, likes: d.likes.includes(id) ? d.likes.filter((x) => x !== id) : [...d.likes, id] }))
  const togglePick = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <div className="pb-40">
      <SubHeader
        title={meta.label}
        right={
          <button
            onClick={() => {
              setSelecting((s) => !s)
              setPicked([])
            }}
            className="mr-2 h-9 rounded-full bg-white px-3.5 text-[13px] font-bold text-bp-strong shadow-sm"
          >
            {selecting ? 'やめる' : '交換に出す'}
          </button>
        }
      />
      <div className="px-5">
        <Chips items={oshis} value={oshi} onChange={setOshi} label="推しで絞り込む" />
        {selecting && <p className="mt-3 text-[13px] font-bold text-bp-strong">交換に出すグッズにチェックを入れてください</p>}
        <ul className="mt-3 space-y-2.5">
          {list.map((g) => {
            const can = g.status === 'own'
            const on = picked.includes(g.id)
            return (
              <li key={g.id}>
                <Card className={`flex items-center gap-3 ${on ? 'ring-2 ring-bp-strong' : ''}`}>
                  {selecting && (
                    <button
                      onClick={() => can && togglePick(g.id)}
                      disabled={!can}
                      role="checkbox"
                      aria-checked={on}
                      aria-label={`${itemLabel(g)}を選ぶ`}
                      className={`flex size-7 shrink-0 items-center justify-center rounded-full border-2 ${
                        on ? 'border-bp-strong bg-bp-strong text-white' : 'border-bp-line bg-white'
                      } disabled:opacity-40`}
                    >
                      {on && <Icon name="check" size={16} stroke={3} />}
                    </button>
                  )}
                  <GoodsArt kind={g.kind} color={memberColor(g.oshi)} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-bold">{itemLabel(g)}</p>
                    <p className="text-[12px] text-bp-sub">
                      {g.series} ・ {g.count}
                      {meta.unit}
                    </p>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${STATUS_CLS[g.status]}`}>
                      {STATUS_LABEL[g.status]}
                    </span>
                  </div>
                  <button
                    onClick={() => toggleLike(g.id)}
                    aria-pressed={data.likes.includes(g.id)}
                    aria-label="お気に入り"
                    className={`flex size-10 items-center justify-center rounded-full ${data.likes.includes(g.id) ? 'text-bp-strong' : 'text-bp-line'}`}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4z"
                        fill={data.likes.includes(g.id) ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        strokeWidth="1.9"
                      />
                    </svg>
                  </button>
                </Card>
              </li>
            )
          })}
        </ul>
      </div>
      {selecting && (
        <div className="absolute inset-x-0 bottom-[84px] z-20 bg-gradient-to-t from-bp-bg px-5 pt-6 pb-3">
          <PrimaryBtn disabled={picked.length === 0} onClick={() => setPosting(true)}>
            {picked.length}件を交換に出す
          </PrimaryBtn>
        </div>
      )}
      {posting && (
        <PostSheet
          goods={data.goods.filter((g) => picked.includes(g.id))}
          onClose={() => setPosting(false)}
          onDone={() => {
            setPosting(false)
            setSelecting(false)
            setPicked([])
          }}
        />
      )}
    </div>
  )
}

/** 交換の投稿。タグはグッズ情報から自動で付く */
function PostSheet({ goods, onClose, onDone }: { goods: GoodsT[]; onClose: () => void; onDone: () => void }) {
  const { data, update, notify, go } = useStore()
  const options: Item[] = [...data.wants, ...goods.map((g) => ({ kind: g.kind, oshi: 'ハル', name: `${g.kind}（どれでも）` }))].filter(
    (w, i, a) => a.findIndex((x) => itemLabel(x) === itemLabel(w)) === i,
  )
  const [want, setWant] = useState(0)
  const [method, setMethod] = useState<Method>('会場手渡し')
  const [boost, setBoost] = useState(false)

  const post = () => {
    const w = options[want]
    update((d) => ({
      ...d,
      goods: d.goods.map((g) => (goods.some((x) => x.id === g.id) ? { ...g, status: 'listed' } : g)),
      listings: [
        ...goods.map<Listing>((g, i) => ({
          id: `my-${Date.now()}-${i}`,
          user: 'あなた',
          ago: 0,
          rating: 4.9,
          deals: 7,
          verified: true,
          give: { kind: g.kind, oshi: g.oshi, name: g.name },
          want: w,
          method,
          boost,
          mine: true,
          goodsId: g.id,
        })),
        ...d.listings,
      ],
    }))
    notify(`${goods.length}件を投稿しました${boost ? '（激求PR つき）' : ''}`)
    onDone()
    go('trade', 'マイ交換')
  }

  return (
    <Sheet title="交換に出す" onClose={onClose}>
      <p className="mb-2 text-[13px] font-bold text-bp-sub">出すグッズ</p>
      <div className="mb-4 space-y-2">
        {goods.map((g) => (
          <div key={g.id} className="flex items-center gap-3 rounded-2xl bg-bp-bg p-2.5">
            <GoodsArt kind={g.kind} color={memberColor(g.oshi)} size={44} />
            <div className="min-w-0">
              <p className="truncate text-[14px] font-bold">{itemLabel(g)}</p>
              <p className="mt-0.5 flex flex-wrap gap-1 text-[11px] font-bold text-bp-strong">
                {[`#${g.oshi}`, `#${g.kind}`, `#${g.series}`].map((t) => (
                  <span key={t} className="rounded-full bg-white px-2">
                    {t}
                  </span>
                ))}
              </p>
            </div>
          </div>
        ))}
        <p className="text-[11px] text-bp-sub">タグはグッズ情報から自動で付きます</p>
      </div>
      <Field label="求めるもの">
        <div className="space-y-2">
          {options.map((o, i) => (
            <button
              key={itemLabel(o)}
              onClick={() => setWant(i)}
              aria-pressed={i === want}
              className={`flex h-11 w-full items-center gap-2 rounded-2xl border px-4 text-left text-[14px] font-bold ${
                i === want ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white'
              }`}
            >
              {itemLabel(o)}
            </button>
          ))}
        </div>
      </Field>
      <Field label="受け渡し方法">
        <div className="flex gap-2">
          {(['会場手渡し', '郵送'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              aria-pressed={m === method}
              className={`h-11 flex-1 rounded-full border text-[14px] font-bold ${m === method ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </Field>
      <button
        onClick={() => setBoost((b) => !b)}
        role="switch"
        aria-checked={boost}
        className={`mb-5 flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left ${boost ? 'border-[#E0A100] bg-[#FFF6DB]' : 'border-bp-line bg-white'}`}
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-[#FFE7A3] text-[#8A5A00]">
          <Icon name="sparkle" />
        </span>
        <span className="flex-1">
          <span className="block text-[14px] font-extrabold">激求PR をつける ¥120</span>
          <span className="block text-[12px] text-bp-sub">新着の上位に24時間表示（モックでは決済しません）</span>
        </span>
        <span className={`h-6 w-11 rounded-full p-0.5 transition-colors ${boost ? 'bg-[#E0A100]' : 'bg-bp-line'}`}>
          <span className={`block size-5 rounded-full bg-white transition-transform ${boost ? 'translate-x-5' : ''}`} />
        </span>
      </button>
      <PrimaryBtn onClick={post}>投稿する</PrimaryBtn>
    </Sheet>
  )
}


/** 手に入れたグッズの登録。数は同じものをまとめて数える */
function AddGoods({ onClose }: { onClose: () => void }) {
  const { update, notify, replace, go, route } = useStore()
  const close = () => {
    onClose()
    // ＋メニューから開いたフォームは、閉じたら一覧の入口に戻す
    if (route.param === 'new') replace('goods')
  }
  const [kind, setKind] = useState<Kind>('トレカ')
  const [oshi, setOshi] = useState('ハル')
  const [name, setName] = useState('')
  const [series, setSeries] = useState('TOUR 2027')
  const [count, setCount] = useState(1)
  const unit = KINDS.find((k) => k.kind === kind)!.unit
  const save = () => {
    update((d) => ({
      ...d,
      goods: [...d.goods, { id: `g-${Date.now()}`, kind, oshi, name: name || kind, series: series || '未設定', count, status: 'own' }],
    }))
    notify(`${oshi} ${name || kind} を${count}${unit}登録しました`)
    onClose()
    if (route.param === 'new') replace('goods', kind)
    else go('goods', kind)
  }
  return (
    <Sheet title="グッズを登録" onClose={close}>
      <Field label="種類">
        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button
              key={k.kind}
              onClick={() => setKind(k.kind)}
              aria-pressed={k.kind === kind}
              className={`h-9 rounded-full border px-3.5 text-[13px] font-bold ${k.kind === kind ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white text-bp-sub'}`}
            >
              {k.label}
            </button>
          ))}
        </div>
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
      <div className="mb-4 flex items-center gap-3 rounded-2xl bg-bp-bg p-3">
        <GoodsArt kind={kind} color={memberColor(oshi)} size={52} />
        <p className="text-[13px] text-bp-sub">推し名・種類・シリーズは、交換に出すときのタグになります</p>
      </div>
      <Field label="名前" input>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="例：トレカ C" className={inputCls} />
      </Field>
      <Field label="シリーズ" input>
        <input value={series} onChange={(e) => setSeries(e.target.value)} className={inputCls} />
      </Field>
      <Field label="数">
        <div className="flex items-center gap-3">
          <button aria-label="減らす" onClick={() => setCount((c) => Math.max(1, c - 1))} className="size-10 rounded-full bg-bp-bg text-[18px] font-bold">
            −
          </button>
          <span className="w-10 text-center text-[18px] font-extrabold tabular-nums" aria-live="polite">
            {count}
            <span className="text-[12px] text-bp-sub">{unit}</span>
          </span>
          <button aria-label="増やす" onClick={() => setCount((c) => c + 1)} className="size-10 rounded-full bg-bp-soft text-[18px] font-bold text-bp-strong">
            ＋
          </button>
        </div>
      </Field>
      <PrimaryBtn onClick={save}>登録する</PrimaryBtn>
    </Sheet>
  )
}
