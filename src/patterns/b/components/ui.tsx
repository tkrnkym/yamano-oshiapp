import { useEffect, useId, useRef, type ReactNode } from 'react'
import type { EventType } from '../data'
import { TAG_STYLE } from './styles'
import { useStore } from '../store'
import { Icon } from './Icon'

/** スマホ枠の中に出す下からのシート */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prev?.focus?.()
    }
  }, [onClose])
  return (
    <div className="absolute inset-0 z-40 flex flex-col justify-end">
      <button aria-label="閉じる" className="absolute inset-0 bg-[#3A2E3F]/40" onClick={onClose} />
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id}
        className="relative max-h-[88%] overflow-y-auto rounded-t-[28px] bg-white px-5 pt-3 pb-8 outline-none"
      >
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-bp-line" />
        <div className="mb-4 flex items-center justify-between">
          <h2 id={id} className="text-[18px] font-extrabold">
            {title}
          </h2>
          <button onClick={onClose} aria-label="閉じる" className="flex size-10 items-center justify-center rounded-full bg-bp-bg">
            <Icon name="close" size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Toast() {
  const { toast } = useStore()
  return (
    <div role="status" aria-live="polite" className="pointer-events-none absolute inset-x-0 top-16 z-50 flex justify-center px-6">
      {toast && (
        <div className="rounded-full bg-bp-ink px-5 py-3 text-center text-[13px] font-bold text-white shadow-lg">{toast}</div>
      )}
    </div>
  )
}

/** 下層画面の見出し。戻るボタンつき */
export function SubHeader({ title, right }: { title: string; right?: ReactNode }) {
  const { back, canBack, tab } = useStore()
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-1 bg-bp-bg/95 px-2 backdrop-blur">
      <button
        onClick={() => (canBack ? back() : tab('home'))}
        aria-label="戻る"
        className="flex size-11 items-center justify-center rounded-full text-bp-ink"
      >
        <Icon name="back" />
      </button>
      <h1 className="flex-1 text-[18px] font-extrabold">{title}</h1>
      {right}
    </header>
  )
}


export function Tag({ type }: { type: EventType }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${TAG_STYLE[type]}`}>{type}</span>
}

export function Pr() {
  return <span className="rounded border border-bp-sub/50 px-1 text-[10px] leading-4 font-bold text-bp-sub">PR</span>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[20px] bg-white p-4 shadow-[0_2px_10px_rgba(214,51,106,0.06)] ${className}`}>{children}</div>
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mt-6 mb-2.5 flex items-center justify-between">
      <h2 className="text-[15px] font-extrabold">{children}</h2>
      {action}
    </div>
  )
}

export function PrimaryBtn({ children, onClick, disabled, className = '' }: { children: ReactNode; onClick?: () => void; disabled?: boolean; className?: string }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex h-12 w-full items-center justify-center gap-1.5 rounded-full bg-bp-strong text-[15px] font-bold text-white disabled:bg-bp-line disabled:text-bp-sub ${className}`}
    >
      {children}
    </button>
  )
}

export function GhostBtn({ children, onClick, className = '' }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex h-11 items-center justify-center gap-1.5 rounded-full border border-bp-strong/40 bg-white px-4 text-[14px] font-bold text-bp-strong ${className}`}
    >
      {children}
    </button>
  )
}

/** 横並びの切り替え（タブ・絞り込み） */
export function Segment<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-1 rounded-full bg-white p-1 shadow-[0_2px_10px_rgba(214,51,106,0.06)]">
      {items.map((it) => (
        <button
          key={it}
          role="tab"
          aria-selected={it === value}
          onClick={() => onChange(it)}
          className={`h-9 flex-1 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${
            it === value ? 'bg-bp-strong text-white' : 'text-bp-sub'
          }`}
        >
          {it}
        </button>
      ))}
    </div>
  )
}

export function Chips<T extends string>({ items, value, onChange, label }: { items: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1">
      {items.map((it) => (
        <button
          key={it}
          aria-pressed={it === value}
          onClick={() => onChange(it)}
          className={`h-9 shrink-0 rounded-full border px-3.5 text-[13px] font-bold whitespace-nowrap ${
            it === value ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line bg-white text-bp-sub'
          }`}
        >
          {it}
        </button>
      ))}
    </div>
  )
}

/** 入力欄は label で包む。ボタンの選択肢は group にして見出しで名前を付ける */
export function Field({ label, children, input }: { label: string; children: ReactNode; input?: boolean }) {
  const id = useId()
  if (input)
    return (
      <label className="mb-4 block">
        <span className="mb-1.5 block text-[13px] font-bold text-bp-sub">{label}</span>
        {children}
      </label>
    )
  return (
    <div role="group" aria-labelledby={id} className="mb-4">
      <span id={id} className="mb-1.5 block text-[13px] font-bold text-bp-sub">
        {label}
      </span>
      {children}
    </div>
  )
}

