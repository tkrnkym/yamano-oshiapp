import type { CSSProperties, ReactNode } from 'react'

type Props = {
  label: string
  className?: string
  style?: CSSProperties
  children: ReactNode
}

/** パターンを表示するスマホ枠。上に「パターン一覧へ」の戻り先を置く */
export function PhoneFrame({ label, className = '', style, children }: Props) {
  return (
    <div className="flex min-h-dvh flex-col items-center bg-[#E9E9EC] sm:justify-center sm:py-6">
      <div className="flex h-11 w-full max-w-[390px] shrink-0 items-center justify-between px-4 text-[13px] font-bold text-[#1F1F24] sm:px-1">
        <a href="#/" className="flex items-center gap-1 underline-offset-4 hover:underline">
          <span aria-hidden="true">←</span> パターン一覧
        </a>
        <span>{label}</span>
      </div>
      <div
        style={style}
        className={`relative h-[calc(100dvh-44px)] w-full max-w-[390px] overflow-hidden sm:h-[844px] sm:rounded-[36px] sm:shadow-2xl ${className}`}
      >
        {children}
      </div>
    </div>
  )
}
