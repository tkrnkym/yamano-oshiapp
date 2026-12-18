import { useState } from 'react'
import { Card, Pr, PrimaryBtn, SectionTitle, Sheet, SubHeader } from '../components/ui'
import { mdw, yen } from '../data'
import { useStore } from '../store'

const TEXT_COLORS = ['#FFFFFF', '#FFE45C', '#3A2E3F']
const BASE_COLORS = ['#F48FB1', '#7FB8F0', '#F2C14E', '#3A2E3F']
const PRESETS = ['ハル', '指さして', 'ウインクして', '投げキスして']

export function Coord() {
  const { data, notify } = useStore()
  const [text, setText] = useState('ハル')
  const [fg, setFg] = useState(TEXT_COLORS[0])
  const [base, setBase] = useState(BASE_COLORS[0])
  const [ordering, setOrdering] = useState(false)
  return (
    <div className="pb-32">
      <SubHeader title="コーデ管理" />
      <div className="px-5">
        <div className="space-y-3">
          {data.coords.map((c) => (
            <Card key={c.id}>
              <p className="text-[12px] font-bold text-bp-strong">{mdw(c.date)}</p>
              <p className="text-[15px] font-extrabold">{c.title}</p>
              <ul className="mt-3 space-y-2">
                {c.items.map((it) => (
                  <li key={it.part} className="flex items-center gap-3 text-[13px]">
                    <span className="w-12 shrink-0 rounded-full bg-bp-bg py-0.5 text-center text-[11px] font-bold text-bp-sub">{it.part}</span>
                    <span className="flex-1">{it.text}</span>
                    <span className="flex gap-1">
                      {it.colors.map((col) => (
                        <span key={col} className="size-4 rounded-full border border-bp-line" style={{ background: col }} />
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <SectionTitle>うちわ文字を作る</SectionTitle>
        <Card>
          <Uchiwa text={text} fg={fg} base={base} />
          <label className="mt-3 block">
            <span className="mb-1.5 block text-[13px] font-bold text-bp-sub">文字（6文字まで）</span>
            <input value={text} maxLength={6} onChange={(e) => setText(e.target.value)} className="h-12 w-full rounded-2xl border border-bp-line bg-bp-bg px-4 text-[15px] outline-none focus:border-bp-strong" />
          </label>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button key={p} onClick={() => setText(p)} className="h-8 rounded-full bg-bp-bg px-3 text-[12px] font-bold text-bp-sub">
                {p}
              </button>
            ))}
          </div>
          <Swatches label="文字の色" colors={TEXT_COLORS} value={fg} onChange={setFg} />
          <Swatches label="縁取り（推し色）" colors={BASE_COLORS} value={base} onChange={setBase} />
          <PrimaryBtn className="mt-4" onClick={() => setOrdering(true)} disabled={!text}>
            うちわ・名前シールを注文
          </PrimaryBtn>
        </Card>

        <button onClick={() => notify('予約ページを開きます（モック）')} className="mt-4 block w-full text-left">
          <Card className="flex items-center gap-3 border border-[#F5C542]/60">
            <div className="flex-1">
              <p className="flex items-center gap-1.5 text-[14px] font-bold">
                公演日のヘアセット・ネイル <Pr />
              </p>
              <p className="text-[12px] text-bp-sub">1/11 水道橋エリアで予約できるサロン</p>
            </div>
            <span className="text-[13px] font-bold text-bp-strong">見る</span>
          </Card>
        </button>
      </div>
      {ordering && <Order text={text} fg={fg} base={base} onClose={() => setOrdering(false)} />}
    </div>
  )
}

function Uchiwa({ text, fg, base, size = 220 }: { text: string; fg: string; base: string; size?: number }) {
  const chars = [...text]
  const fs = chars.length <= 2 ? 64 : chars.length <= 4 ? 44 : 34
  return (
    <svg viewBox="0 0 220 200" width="100%" style={{ maxWidth: size }} className="mx-auto block" role="img" aria-label={`うちわのプレビュー：${text}`}>
      <rect x="102" y="150" width="16" height="48" rx="6" fill="#E9D8C3" />
      <path d="M110 8c55 0 92 30 92 74s-37 74-92 74S18 126 18 82 55 8 110 8z" fill={base} />
      <path d="M110 22c46 0 76 25 76 60s-30 60-76 60-76-25-76-60 30-60 76-60z" fill="#FFFFFF" opacity="0.25" />
      <text
        x="110"
        y="82"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={fs}
        fontWeight="800"
        fontFamily="'M PLUS Rounded 1c', sans-serif"
        fill={fg}
        stroke={fg === '#FFFFFF' || fg === '#FFE45C' ? '#3A2E3F' : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        {text || ' '}
      </text>
    </svg>
  )
}

function Swatches({ label, colors, value, onChange }: { label: string; colors: string[]; value: string; onChange: (c: string) => void }) {
  return (
    <div className="mt-3">
      <p className="mb-1.5 text-[13px] font-bold text-bp-sub">{label}</p>
      <div className="flex gap-2.5" role="radiogroup" aria-label={label}>
        {colors.map((c) => (
          <button
            key={c}
            role="radio"
            aria-checked={c === value}
            aria-label={c}
            onClick={() => onChange(c)}
            className={`size-9 rounded-full border-2 ${c === value ? 'border-bp-strong ring-2 ring-bp-soft' : 'border-bp-line'}`}
            style={{ background: c }}
          />
        ))}
      </div>
    </div>
  )
}

const PRODUCTS = [
  { id: 'sticker', name: 'うちわ用 文字シール', price: 880 },
  { id: 'name', name: '名前シール（2枚組）', price: 550 },
  { id: 'full', name: 'うちわ完成品', price: 1980 },
]

/** 資料 p.17 の YAMANO PRINTING の製造につなぐ想定 */
function Order({ text, fg, base, onClose }: { text: string; fg: string; base: string; onClose: () => void }) {
  const { notify } = useStore()
  const [qty, setQty] = useState<Record<string, number>>({ sticker: 1, name: 0, full: 0 })
  const total = PRODUCTS.reduce((n, p) => n + p.price * (qty[p.id] ?? 0), 0)
  const [done, setDone] = useState(false)
  return (
    <Sheet title={done ? 'ご注文ありがとうございます' : 'うちわ・名前シールを注文'} onClose={onClose}>
      {done ? (
        <div className="text-center">
          <Uchiwa text={text} fg={fg} base={base} size={150} />
          <p className="mt-3 text-[14px] font-bold">1/11 の公演に間に合うよう、1/6 までにお届けします（モック）</p>
          <PrimaryBtn className="mt-5" onClick={onClose}>
            閉じる
          </PrimaryBtn>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3 rounded-2xl bg-bp-bg p-3">
            <div className="w-20 shrink-0">
              <Uchiwa text={text} fg={fg} base={base} size={80} />
            </div>
            <p className="text-[13px]">
              「<b>{text}</b>」のデザインで作ります
            </p>
          </div>
          <ul className="mt-4 space-y-2">
            {PRODUCTS.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-2xl border border-bp-line p-3">
                <div className="flex-1">
                  <p className="text-[14px] font-bold">{p.name}</p>
                  <p className="text-[12px] text-bp-sub">{yen(p.price)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button aria-label={`${p.name}を減らす`} onClick={() => setQty((q) => ({ ...q, [p.id]: Math.max(0, (q[p.id] ?? 0) - 1) }))} className="size-9 rounded-full bg-bp-bg text-[18px] font-bold">
                    −
                  </button>
                  <span className="w-5 text-center font-bold tabular-nums" aria-live="polite">
                    {qty[p.id] ?? 0}
                  </span>
                  <button aria-label={`${p.name}を増やす`} onClick={() => setQty((q) => ({ ...q, [p.id]: (q[p.id] ?? 0) + 1 }))} className="size-9 rounded-full bg-bp-soft text-[18px] font-bold text-bp-strong">
                    ＋
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between text-[15px] font-extrabold">
            <span>合計</span>
            <span>{yen(total)}</span>
          </p>
          <p className="mt-1 text-[11px] text-bp-sub">製造・発送：YAMANO PRINTING（予定）／価格はモックです</p>
          <PrimaryBtn
            className="mt-4"
            disabled={total === 0}
            onClick={() => {
              setDone(true)
              notify('注文を受け付けました（モック）')
            }}
          >
            注文に進む
          </PrimaryBtn>
        </>
      )}
    </Sheet>
  )
}
