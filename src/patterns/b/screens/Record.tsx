import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Card, Field, PrimaryBtn, Segment, Sheet, SubHeader } from '../components/ui'
import { inputCls } from '../components/styles'
import { md, type Report, type Scope } from '../data'
import { useStore } from '../store'

const TABS = ['自分の記録', 'みんなのレポ'] as const

export function Record() {
  const { data, update, route } = useStore()
  const [tab, setTab] = useState<(typeof TABS)[number]>(route.param === 'others' ? 'みんなのレポ' : '自分の記録')
  const [open, setOpen] = useState<Report | null>(null)
  const [writing, setWriting] = useState(route.param === 'new')
  const list = data.reports.filter((r) => (tab === '自分の記録' ? r.mine : r.scope === '全体'))
  const like = (id: string) =>
    update((d) => ({
      ...d,
      likes: d.likes.includes(id) ? d.likes.filter((x) => x !== id) : [...d.likes, id],
      reports: d.reports.map((r) => (r.id === id ? { ...r, likes: r.likes + (d.likes.includes(id) ? -1 : 1) } : r)),
    }))
  return (
    <div className="pb-32">
      <SubHeader
        title="セトリ・記録"
        right={
          <button onClick={() => setWriting(true)} className="mr-2 flex h-9 items-center gap-1 rounded-full bg-bp-strong px-3.5 text-[13px] font-bold text-white">
            <Icon name="memo" size={16} /> 書く
          </button>
        }
      />
      <div className="px-5">
        <Segment items={TABS} value={tab} onChange={setTab} label="記録の表示" />
        <div className="mt-4 space-y-3">
          {list.map((r) => (
            <Card key={r.id}>
              <button onClick={() => setOpen(r)} className="block w-full text-left">
                <p className="text-[12px] font-bold text-bp-strong">
                  {md(r.date)} ・ {r.venue}
                </p>
                <p className="mt-0.5 text-[15px] font-extrabold">{r.title}</p>
                <p className="mt-1 line-clamp-2 text-[13px] text-bp-sub">{r.text}</p>
              </button>
              <div className="mt-3 flex items-center gap-3 text-[12px] text-bp-sub">
                {(!r.mine || tab === 'みんなのレポ') && <span className="font-bold text-bp-ink">{r.author}</span>}
                {r.setlist.length > 0 && <span>セトリ {r.setlist.length}曲</span>}
                {r.mine && <span className="rounded-full bg-bp-bg px-2 py-0.5 font-bold">{r.scope}</span>}
                <button
                  onClick={() => like(r.id)}
                  aria-pressed={data.likes.includes(r.id)}
                  className={`ml-auto flex h-9 items-center gap-1 rounded-full px-2 font-bold ${data.likes.includes(r.id) ? 'text-bp-strong' : ''}`}
                >
                  <Icon name="heart" size={18} /> {r.likes}
                </button>
              </div>
            </Card>
          ))}
        </div>
        {tab === 'みんなのレポ' && <p className="mt-4 text-center text-[11px] text-bp-sub">全体公開された記録だけが載ります</p>}
      </div>
      {open && <Detail r={open} onClose={() => setOpen(null)} />}
      {writing && <Write onClose={() => setWriting(false)} onSaved={(s) => setTab(s === '全体' ? 'みんなのレポ' : '自分の記録')} />}
    </div>
  )
}

function Detail({ r, onClose }: { r: Report; onClose: () => void }) {
  const { data, go } = useStore()
  const coord = data.coords.find((c) => c.id === r.coordId)
  return (
    <Sheet title={r.mine ? '自分の記録' : `${r.author}のレポ`} onClose={onClose}>
      <p className="text-[12px] font-bold text-bp-strong">
        {md(r.date)} ・ {r.venue}
      </p>
      <p className="text-[17px] font-extrabold">{r.title}</p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex aspect-square items-center justify-center rounded-2xl bg-bp-bg text-bp-line">
            <Icon name="photo" size={28} />
          </div>
        ))}
      </div>
      <p className="mt-1 text-[11px] text-bp-sub">写真枠（モック）</p>
      {r.setlist.length > 0 && (
        <>
          <p className="mt-4 mb-1.5 text-[13px] font-extrabold">セットリスト</p>
          <ol className="space-y-1 text-[14px]">
            {r.setlist.map((s, i) => (
              <li key={s} className="flex gap-2">
                <span className="w-5 text-right font-bold text-bp-strong tabular-nums">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </>
      )}
      <p className="mt-4 mb-1.5 text-[13px] font-extrabold">感想</p>
      <p className="text-[14px] leading-relaxed">{r.text}</p>
      {coord && (
        <button onClick={() => go('coord')} className="mt-4 flex w-full items-center gap-2 rounded-2xl bg-bp-bg p-3 text-left text-[13px] font-bold">
          <Icon name="shirt" size={18} className="text-bp-strong" />
          この日のコーデ：{coord.items[0].text}
        </button>
      )}
    </Sheet>
  )
}

function Write({ onClose, onSaved }: { onClose: () => void; onSaved: (s: Scope) => void }) {
  const { data, update, notify } = useStore()
  const past = data.events.filter((e) => e.type === 'ライブ')
  const [ev, setEv] = useState(past[0]?.id ?? '')
  const [setlist, setSetlist] = useState('')
  const [text, setText] = useState('')
  const [scope, setScope] = useState<Scope>('フォロワー')
  const save = () => {
    const e = data.events.find((x) => x.id === ev)!
    update((d) => ({
      ...d,
      reports: [
        {
          id: `r-${Date.now()}`,
          author: 'あなた',
          mine: true,
          date: e.date,
          title: e.title,
          venue: e.place,
          setlist: setlist.split('\n').map((s) => s.trim()).filter(Boolean),
          text,
          scope,
          likes: 0,
        },
        ...d.reports,
      ],
    }))
    notify(scope === '全体' ? '保存しました。みんなのレポにも載ります' : '保存しました')
    onSaved(scope)
    onClose()
  }
  return (
    <Sheet title="記録を書く" onClose={onClose}>
      <Field label="公演" input>
        <select value={ev} onChange={(e) => setEv(e.target.value)} className={inputCls}>
          {past.map((e) => (
            <option key={e.id} value={e.id}>
              {md(e.date)} {e.title}
            </option>
          ))}
        </select>
      </Field>
      <Field label="セトリ（1行に1曲）" input>
        <textarea value={setlist} onChange={(e) => setSetlist(e.target.value)} rows={4} placeholder={'Starlight Parade\nひかりの約束'} className={`${inputCls} h-auto py-3`} />
      </Field>
      <Field label="感想" input>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder="今日いちばんの場面は？" className={`${inputCls} h-auto py-3`} />
      </Field>
      <Field label="公開範囲">
        <div className="flex gap-2">
          {(['自分のみ', 'フォロワー', '全体'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setScope(s)}
              aria-pressed={s === scope}
              className={`h-10 flex-1 rounded-full border text-[13px] font-bold ${s === scope ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white text-bp-sub'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </Field>
      <PrimaryBtn onClick={save} disabled={!text && !setlist}>
        保存する
      </PrimaryBtn>
    </Sheet>
  )
}
