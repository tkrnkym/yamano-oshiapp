import { useState } from 'react'
import { Icon } from '../b/components/Icon'
import { Pr } from '../b/components/ui'
import { useStore } from '../b/store'
import { Art } from '../c/Art'
import { FILTERS, POSTS, type FilterId, type Post } from './posts'
import { PostSheet } from './PostSheet'

/** パターンDのホーム。Instagramのように画像が主役の1カラムのフィード */
export function Home() {
  const { tab, openSkin } = useStore()
  const [filter, setFilter] = useState<FilterId>('すべて')
  const [open, setOpen] = useState<Post | null>(null)
  const [liked, setLiked] = useState<string[]>([])
  const [saved, setSaved] = useState<string[]>([])
  const [burst, setBurst] = useState<string | null>(null)
  const posts = POSTS.filter((p) => filter === 'すべて' || p.tags.includes(filter))
  const toggle = (list: string[], set: (l: string[]) => void, id: string) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  const like = (id: string) => toggle(liked, setLiked, id)
  /** 画像のダブルタップは「いいね」だけ（取り消さない） */
  const likeByImage = (id: string) => {
    if (!liked.includes(id)) setLiked([...liked, id])
    setBurst(id)
    window.setTimeout(() => setBurst(null), 700)
  }

  return (
    <div className="pb-32">
      <header className="sticky top-0 z-20 flex items-center gap-2 border-b border-bp-line bg-bp-bg/95 px-4 py-3 backdrop-blur">
        <h1 className="flex-1 text-[22px] font-extrabold text-bp-strong">
          Oshi note <span aria-hidden="true">♡</span>
        </h1>
        <button onClick={openSkin} aria-label="着せ替え" className="flex size-11 items-center justify-center rounded-full text-bp-ink">
          <Icon name="palette" />
        </button>
        <button onClick={() => tab('news')} aria-label="お知らせ" className="flex size-11 items-center justify-center rounded-full text-bp-ink">
          <Icon name="bell" />
        </button>
      </header>

      {/* ストーリーズのような丸いフィルター。選んだものに色の輪をつける */}
      <div role="tablist" aria-label="表示する推しと種類" className="flex gap-3 overflow-x-auto px-4 py-3">
        {FILTERS.map((f) => {
          const on = f.id === filter
          return (
            <button key={f.id} role="tab" aria-selected={on} onClick={() => setFilter(f.id)} className="flex w-[64px] shrink-0 flex-col items-center gap-1">
              <span className={`rounded-full p-[3px] ${on ? 'bg-gradient-to-tr from-bp to-bp-strong' : 'bg-bp-line'}`}>
                <span className="flex size-[56px] items-center justify-center rounded-full border-[3px] border-bp-bg text-[15px] font-extrabold text-white" style={{ background: f.color }}>
                  {f.icon ? <Icon name={f.icon} size={24} stroke={2.2} /> : <span className="text-[22px]">{f.id.slice(0, 1)}</span>}
                </span>
              </span>
              <span className={`text-[12px] ${on ? 'font-extrabold text-bp-ink' : 'text-bp-sub'}`}>{f.id}</span>
            </button>
          )
        })}
      </div>

      <ul className="border-t border-bp-line">
        {posts.map((p) => (
          <li key={p.id} className="border-b border-bp-line bg-white pb-3">
            <Card
              p={p}
              liked={liked.includes(p.id)}
              saved={saved.includes(p.id)}
              burst={burst === p.id}
              onLike={() => like(p.id)}
              onDoubleLike={() => likeByImage(p.id)}
              onSave={() => toggle(saved, setSaved, p.id)}
              onOpen={() => setOpen(p)}
            />
          </li>
        ))}
      </ul>
      {open && (
        <PostSheet
          p={open}
          liked={liked.includes(open.id)}
          onLike={() => like(open.id)}
          onOpenOther={(q) => setOpen(q)}
          onClose={() => setOpen(null)}
        />
      )}
    </div>
  )
}

function Avatar({ p, size = 36 }: { p: Post; size?: number }) {
  return (
    <span className="shrink-0 rounded-full bg-gradient-to-tr from-bp to-bp-strong p-[2px]" aria-hidden="true">
      <span className="flex items-center justify-center rounded-full border-2 border-white font-extrabold text-white" style={{ background: p.avatar, width: size, height: size, fontSize: size * 0.4 }}>
        {p.author.slice(0, 1)}
      </span>
    </span>
  )
}

type CardProps = {
  p: Post
  liked: boolean
  saved: boolean
  burst: boolean
  onLike: () => void
  onDoubleLike: () => void
  onSave: () => void
  onOpen: () => void
}

/** 1件の投稿。タップで関連情報、ダブルタップでいいね */
function Card({ p, liked, saved, burst, onLike, onDoubleLike, onSave, onOpen }: CardProps) {
  const [timer, setTimer] = useState<number | null>(null)
  const tapImage = () => {
    if (timer) {
      window.clearTimeout(timer)
      setTimer(null)
      onDoubleLike()
      return
    }
    setTimer(
      window.setTimeout(() => {
        setTimer(null)
        onOpen()
      }, 260),
    )
  }
  const count = (p.likes ?? 0) + (liked ? 1 : 0)
  return (
    <article aria-label={`${p.author}の投稿`}>
      <div className="flex items-center gap-2.5 px-3 py-2.5">
        <Avatar p={p} />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-[14px] font-extrabold">
            <span className="truncate">{p.author}</span>
            {p.official && (
              <span className="flex size-4 items-center justify-center rounded-full bg-bp-strong text-white" aria-label="公式">
                <Icon name="check" size={11} stroke={3} />
              </span>
            )}
          </p>
          <p className="flex items-center gap-1 truncate text-[12px] text-bp-sub">
            {p.kind === '広告' ? <Pr /> : p.kind === 'AIまとめ' ? '公式サイトと公式Xから自動でまとめました' : p.kind}
          </p>
        </div>
        <button onClick={onOpen} aria-label="関連情報を見る" className="flex size-10 items-center justify-center text-bp-sub">
          <Icon name="more" size={24} stroke={3} />
        </button>
      </div>

      <button onClick={tapImage} aria-label={`画像：${p.art.label}。タップで関連情報、ダブルタップでいいね`} className="relative block w-full">
        <Art kind={p.art.kind} color={p.art.color} label={p.art.label} square className="block aspect-square w-full" />
        {p.kind === 'AIまとめ' && (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white">
            <Icon name="sparkle" size={12} stroke={2.4} /> AIまとめ
          </span>
        )}
        {burst && (
          <svg viewBox="0 0 24 24" className="pointer-events-none absolute inset-0 m-auto size-28 animate-[pop_.7s_ease-out_forwards] text-white drop-shadow-lg" aria-hidden="true">
            <path d="M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4z" fill="currentColor" />
          </svg>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold text-white">タップで関連情報</span>
      </button>

      <div className="flex items-center px-1.5 pt-1">
        <button onClick={onLike} aria-pressed={liked} aria-label="いいね" className={`flex size-11 items-center justify-center ${liked ? 'text-[#E0245E]' : 'text-bp-ink'}`}>
          <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 19.5s-7-4.3-7-9.4A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.1c0 5.1-7 9.4-7 9.4z" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          </svg>
        </button>
        <button onClick={onOpen} aria-label="関連情報" className="flex size-11 items-center justify-center text-bp-ink">
          <Icon name="sparkle" size={24} />
        </button>
        <span className="flex-1" />
        <button onClick={onSave} aria-pressed={saved} aria-label="保存" className="flex size-11 items-center justify-center text-bp-ink">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.5h10v15l-5-3.6-5 3.6z" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div className="px-3.5">
        {count > 0 && <p className="text-[14px] font-extrabold">いいね！ {count.toLocaleString()}件</p>}
        <p className="mt-0.5 line-clamp-3 text-[14px] leading-relaxed">
          <span className="mr-1.5 font-extrabold">{p.author}</span>
          {p.caption}
        </p>
        {p.time && <p className="mt-1 text-[12px] text-bp-sub">{p.time}</p>}
      </div>
    </article>
  )
}
