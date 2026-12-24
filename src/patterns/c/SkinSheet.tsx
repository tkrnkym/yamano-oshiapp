import { useState } from 'react'
import { Sheet } from '../b/components/ui'
import { MEMBERS, GROUP } from '../b/data'
import { contrastWithWhite, normalizeHex, palette, PATTERNS, PRESETS, skinStyle, SWATCHES, type Skin } from './skins'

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

      <CustomColor skin={skin} onPick={(hex) => set({ color: `custom:${hex}` })} />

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

/** カラーパレットから選ぶか、カラーコードを入力する */
function CustomColor({ skin, onPick }: { skin: Skin; onPick: (hex: string) => void }) {
  const current = skin.color.startsWith('custom:') ? skin.color.slice(7) : ''
  const [code, setCode] = useState(current || '#')
  const valid = normalizeHex(code)
  const pick = (hex: string) => {
    setCode(hex)
    onPick(hex)
  }
  const p = palette(skin)
  return (
    <>
      <p className="mt-5 mb-2 text-[13px] font-bold text-bp-sub">カラーパレットから選ぶ</p>
      <div role="radiogroup" aria-label="カラーパレット" className="grid grid-cols-9 gap-1.5">
        {SWATCHES.map((hex) => {
          const on = current === hex
          return (
            <button
              key={hex}
              role="radio"
              aria-checked={on}
              aria-label={hex}
              onClick={() => pick(hex)}
              className={`aspect-square rounded-full border border-black/10 ${on ? 'ring-2 ring-bp-strong ring-offset-2' : ''}`}
              style={{ background: hex }}
            />
          )
        })}
      </div>

      <p className="mt-4 mb-2 text-[13px] font-bold text-bp-sub">カラーコードで指定する</p>
      <div className="flex items-center gap-2">
        <label className="relative size-12 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-bp-line" style={{ background: valid ?? '#FFFFFF' }}>
          <span className="sr-only">色を選ぶ</span>
          <input
            type="color"
            value={valid ?? '#F26A92'}
            onChange={(e) => pick(e.target.value.toUpperCase())}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
        </label>
        <input
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            const hex = normalizeHex(e.target.value)
            if (hex) onPick(hex)
          }}
          onBlur={() => valid && setCode(valid)}
          aria-label="カラーコード"
          aria-invalid={code.length > 1 && !valid}
          aria-describedby="code-help"
          placeholder="#F26A92"
          maxLength={7}
          spellCheck={false}
          className="h-12 min-w-0 flex-1 rounded-2xl border border-bp-line bg-bp-bg px-4 font-mono text-[16px] uppercase outline-none focus:border-bp-strong aria-[invalid=true]:border-[#B42A56]"
        />
      </div>
      <p id="code-help" className={`mt-1.5 text-[11px] ${code.length > 1 && !valid ? 'font-bold text-[#B42A56]' : 'text-bp-sub'}`}>
        {code.length > 1 && !valid
          ? 'カラーコードは #F26A92 や #F69 の形で入力してください'
          : skin.color.startsWith('custom:') && contrastWithWhite(p.hex) < 4.5
            ? `ボタンと文字は読みやすいよう ${p.strong} に濃くして使います`
            : '#RRGGBB か #RGB の形で入力すると、すぐに反映されます'}
      </p>
    </>
  )
}
