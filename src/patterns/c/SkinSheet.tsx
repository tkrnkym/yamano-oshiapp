import { Sheet } from '../b/components/ui'
import { MEMBERS, GROUP } from '../b/data'
import { palette, PATTERNS, PRESETS, skinStyle, type Skin } from './skins'

/** 着せ替え。テーマカラー（プリセットか推し色）と背景の柄を選ぶ */
export function SkinSheet({ skin, onChange, onClose }: { skin: Skin; onChange: (s: Skin) => void; onClose: () => void }) {
  const set = (patch: Partial<Skin>) => onChange({ ...skin, ...patch })
  return (
    <Sheet title="着せ替え" onClose={onClose}>
      <Preview skin={skin} />

      <p className="mt-5 mb-2 text-[13px] font-bold text-bp-sub">テーマカラー</p>
      <div role="radiogroup" aria-label="テーマカラー" className="grid grid-cols-3 gap-2">
        {PRESETS.map((p) => {
          const on = skin.color === p.id
          return (
            <button
              key={p.id}
              role="radio"
              aria-checked={on}
              onClick={() => set({ color: p.id })}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border bg-white p-2.5 text-[12px] font-bold whitespace-nowrap ${on ? 'border-bp-strong ring-2 ring-bp-soft' : 'border-bp-line'}`}
            >
              <span className="flex -space-x-1.5" aria-hidden="true">
                <span className="size-5 rounded-full ring-2 ring-white" style={{ background: p.bp }} />
                <span className="size-5 rounded-full ring-2 ring-white" style={{ background: p.strong }} />
              </span>
              {p.name}
            </button>
          )
        })}
      </div>

      <p className="mt-5 mb-2 text-[13px] font-bold text-bp-sub">推し色にする</p>
      <div role="radiogroup" aria-label="推し色" className="flex flex-wrap gap-2">
        {MEMBERS.filter((m) => m.name !== GROUP).map((m) => {
          const on = skin.color === `oshi:${m.name}`
          return (
            <button
              key={m.name}
              role="radio"
              aria-checked={on}
              onClick={() => set({ color: `oshi:${m.name}` })}
              className={`flex h-10 items-center gap-2 rounded-full border bg-white px-3.5 text-[13px] font-bold ${on ? 'border-bp-strong ring-2 ring-bp-soft' : 'border-bp-line'}`}
            >
              <span className="size-4 rounded-full" style={{ background: m.color }} />
              {m.name}
            </button>
          )
        })}
      </div>

      <p className="mt-5 mb-2 text-[13px] font-bold text-bp-sub">背景の柄</p>
      <div role="radiogroup" aria-label="背景の柄" className="grid grid-cols-4 gap-2">
        {PATTERNS.map((p) => {
          const on = skin.pattern === p.id
          return (
            <button
              key={p.id}
              role="radio"
              aria-checked={on}
              onClick={() => set({ pattern: p.id })}
              className={`flex flex-col items-center gap-1.5 rounded-2xl border p-2 text-[12px] font-bold ${on ? 'border-bp-strong ring-2 ring-bp-soft' : 'border-bp-line'}`}
            >
              <span className="h-10 w-full rounded-xl border border-bp-line bg-bp-bg" style={{ backgroundImage: skinStyle({ ...skin, pattern: p.id }).backgroundImage }} />
              {p.name}
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-[11px] text-bp-sub">設定はこの端末に保存されます。データの保存とは別です（モック）</p>
    </Sheet>
  )
}

function Preview({ skin }: { skin: Skin }) {
  const p = palette(skin)
  return (
    <div className="overflow-hidden rounded-[20px] border border-bp-line bg-bp-bg p-3" style={{ backgroundImage: skinStyle(skin).backgroundImage }} aria-label={`プレビュー：${p.name}`} role="img">
      <div className="rounded-2xl bg-gradient-to-br from-bp-strong via-bp-strong to-bp p-3 text-white">
        <p className="text-[11px] font-bold">次のライブまで</p>
        <p className="text-[22px] leading-none font-extrabold">
          あと24<span className="text-[13px]">日</span>
        </p>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <span className="rounded-full bg-bp-soft px-2.5 py-1 text-[11px] font-bold text-bp-strong">ハル</span>
        <span className="rounded-full border border-bp-line bg-white px-2.5 py-1 text-[11px] font-bold text-bp-sub">グッズ</span>
        <span className="ml-auto rounded-full bg-bp-strong px-3 py-1.5 text-[11px] font-bold text-white">マッチ！</span>
      </div>
    </div>
  )
}
