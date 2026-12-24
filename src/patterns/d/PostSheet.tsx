import { Icon } from '../b/components/Icon'
import { GhostBtn, PrimaryBtn, Pr, Sheet } from '../b/components/ui'
import { daysUntil, KINDS, mdw } from '../b/data'
import { useStore } from '../b/store'
import { Art } from '../c/Art'
import { POSTS, type Post } from './posts'

const MEMBER_TAGS = ['ハル', 'ミナト', 'ソラ']

/** 画像をタップすると下から出る、その投稿の関連情報 */
export function PostSheet({ p, liked, onLike, onOpenOther, onClose }: { p: Post; liked: boolean; onLike: () => void; onOpenOther: (q: Post) => void; onClose: () => void }) {
  const { data, update, notify, go } = useStore()
  const members = p.tags.filter((t) => MEMBER_TAGS.includes(t))
  const added = p.event ? data.events.some((e) => e.title === p.event!.title) : false
  const addEvent = () => {
    const e = p.event!
    update((d) => ({ ...d, events: [...d.events, { id: `ev-${p.id}`, ...e }].sort((a, b) => a.date.localeCompare(b.date)) }))
    notify(`${mdw(e.date)} の予定をカレンダーに追加しました`)
  }
  // 推しのグッズを何点持っているか（グッズの投稿のときに出す）
  const myGoods = p.tags.includes('グッズ')
    ? KINDS.map((k) => ({
        ...k,
        n: data.goods.filter((g) => g.kind === k.kind && g.status === 'own' && (members.length === 0 || members.includes(g.oshi))).reduce((s, g) => s + g.count, 0),
      })).filter((k) => k.n > 0)
    : []
  const related = POSTS.filter((q) => q.id !== p.id && q.tags.some((t) => p.tags.includes(t))).slice(0, 6)

  return (
    <Sheet title="関連情報" onClose={onClose}>
      <div className="flex gap-3">
        <Art kind={p.art.kind} color={p.art.color} label={p.art.label} square className="block size-[88px] shrink-0 rounded-2xl" />
        <div className="min-w-0 flex-1">
          <p className="text-[16px] leading-snug font-extrabold">{p.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] text-bp-sub">
            {p.kind === '広告' && <Pr />}
            {p.author}
            {p.time && ` ・ ${p.time}`}
          </p>
          <button onClick={onLike} aria-pressed={liked} className={`mt-1.5 flex h-8 items-center gap-1 rounded-full text-[13px] font-bold ${liked ? 'text-[#E0245E]' : 'text-bp-sub'}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4z" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" />
            </svg>
            いいね {((p.likes ?? 0) + (liked ? 1 : 0)).toLocaleString()}
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {p.tags.map((t) => (
          <span key={t} className="rounded-full bg-bp-soft px-2.5 py-1 text-[12px] font-bold text-bp-strong">
            #{t}
          </span>
        ))}
      </div>

      {p.summary && (
        <div className="mt-4 rounded-2xl bg-bp-bg p-3.5">
          <p className="mb-1.5 flex items-center gap-1 text-[12px] font-bold text-bp-strong">
            <Icon name="sparkle" size={14} stroke={2.4} /> {p.kind === 'AIまとめ' ? 'AIの要約' : 'ポイント'}
          </p>
          <ul className="space-y-1 text-[14px]">
            {p.summary.map((s) => (
              <li key={s} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-bp" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {p.event && (
        <>
          <h3 className="mt-5 mb-2 text-[14px] font-extrabold">関連する予定</h3>
          <div className="flex items-center gap-3 rounded-2xl border border-bp-line p-3">
            <span className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-bp-soft text-bp-strong">
              <span className="text-[10px] font-bold">あと</span>
              <span className="text-[17px] leading-none font-extrabold">{Math.max(0, daysUntil(p.event.date))}</span>
            </span>
            <div className="min-w-0 text-[13px]">
              <p className="font-bold">{p.event.title}</p>
              <p className="text-bp-sub">
                {mdw(p.event.date)} ・ {p.event.time} ・ {p.event.place}
              </p>
            </div>
          </div>
          <PrimaryBtn className="mt-2.5" onClick={addEvent} disabled={added}>
            <Icon name={added ? 'check' : 'calendar'} size={18} />
            {added ? 'カレンダーに追加済み' : 'この内容でカレンダーに追加'}
          </PrimaryBtn>
        </>
      )}

      {myGoods.length > 0 && (
        <>
          <h3 className="mt-5 mb-2 text-[14px] font-extrabold">あなたの持っているグッズ{members.length > 0 && `（${members.join('・')}）`}</h3>
          <div className="grid grid-cols-3 gap-2">
            {myGoods.map((k) => (
              <button key={k.kind} onClick={() => go('goods', k.kind)} className="rounded-2xl border border-bp-line p-2.5 text-left">
                <span className="block text-[11px] text-bp-sub">{k.label}</span>
                <span className="text-[18px] font-extrabold">
                  {k.n}
                  <span className="text-[11px]">{k.unit}</span>
                </span>
              </button>
            ))}
          </div>
        </>
      )}

      {p.to && (
        <GhostBtn className="mt-4 w-full" onClick={() => go(p.to!.name, p.to!.param)}>
          {p.kind === '広告' ? '詳しく見る' : p.to.name === 'trade' ? '交換マッチングを見る' : p.to.name === 'coord' ? 'コーデ・うちわを作る' : p.to.name === 'goods' ? 'グッズ管理を開く' : '記録を開く'}
        </GhostBtn>
      )}

      {related.length > 0 && (
        <>
          <h3 className="mt-5 mb-2 text-[14px] font-extrabold">関連する投稿</h3>
          <ul className="grid grid-cols-3 gap-1">
            {related.map((q) => (
              <li key={q.id}>
                <button onClick={() => onOpenOther(q)} aria-label={`${q.author}：${q.title}`} className="block w-full overflow-hidden rounded-lg">
                  <Art kind={q.art.kind} color={q.art.color} label={q.art.label} square className="block aspect-square w-full" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-4 text-[11px] text-bp-sub">投稿・公式情報は架空のダミーです。コメントやメッセージの機能はありません（いいねのみ）</p>
    </Sheet>
  )
}
