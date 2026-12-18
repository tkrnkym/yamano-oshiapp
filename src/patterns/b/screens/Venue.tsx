import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Card, Pr, SectionTitle, Segment, SubHeader } from '../components/ui'
import { VENUES } from '../data'
import { useStore } from '../store'

export function Venue() {
  const { route, notify } = useStore()
  const [id, setId] = useState(route.param ?? VENUES[0].id)
  const v = VENUES.find((x) => x.id === id) ?? VENUES[0]
  const names = VENUES.map((x) => x.name)
  return (
    <div className="pb-32">
      <SubHeader title="キャパ情報" />
      <div className="px-5">
        <Segment items={names} value={v.name} onChange={(n) => setId(VENUES.find((x) => x.name === n)!.id)} label="会場" />
        <Card className="mt-4">
          <p className="text-[12px] text-bp-sub">{v.area}</p>
          <p className="text-[20px] font-extrabold">{v.name}</p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-[12px] font-bold text-bp-sub">キャパ</span>
            <span className="text-[28px] font-extrabold text-bp-strong">{v.capacity}</span>
          </div>
          <p className="mt-1 text-[11px] text-bp-sub">モックの参考値です。公演ごとの構成で変わります</p>
        </Card>

        <SectionTitle>座席の位置関係</SectionTitle>
        <Card>
          <Seats />
          <p className="mt-2 text-[12px] text-bp-sub">あなたの席（2階 3塁側 23列）からステージまでの位置関係です（モック）</p>
        </Card>

        <SectionTitle>アクセス</SectionTitle>
        <Card className="p-0">
          <ul className="divide-y divide-bp-line">
            {v.access.map((a) => (
              <li key={a.line} className="flex items-center gap-3 px-4 py-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#E2F0FB] text-[#3484D0]">
                  <Icon name="train" size={18} />
                </span>
                <span className="flex-1 text-[14px] font-bold">{a.line}</span>
                <span className="text-[13px] text-bp-sub">{a.walk}</span>
              </li>
            ))}
          </ul>
        </Card>

        <SectionTitle>周辺施設</SectionTitle>
        <div className="space-y-2.5">
          {v.nearby.map((n) => (
            <Card key={n.name} className={`flex items-center gap-3 ${n.pr ? 'border border-[#F5C542]/60' : ''}`}>
              <span className="w-16 shrink-0 rounded-full bg-bp-bg py-1 text-center text-[11px] font-bold text-bp-sub">{n.kind}</span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-[14px] font-bold">
                  {n.name} {n.pr && <Pr />}
                </p>
                <p className="text-[12px] text-bp-sub">{n.note}</p>
              </div>
              {n.pr && (
                <button onClick={() => notify('予約ページを開きます（モック）')} className="h-9 shrink-0 rounded-full bg-bp-strong px-3 text-[12px] font-bold text-white">
                  予約
                </button>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

/** 会場の簡易図。ステージ、アリーナ、スタンドと自分の席 */
function Seats() {
  return (
    <svg viewBox="0 0 300 190" className="w-full" role="img" aria-label="会場の簡易図。ステージは北側、あなたの席は南西の2階スタンド">
      <ellipse cx="150" cy="100" rx="140" ry="85" fill="#FDF6F8" stroke="#F1E3E8" strokeWidth="2" />
      <ellipse cx="150" cy="100" rx="112" ry="64" fill="#fff" stroke="#F1E3E8" strokeWidth="2" />
      <rect x="105" y="28" width="90" height="22" rx="6" fill="#F26A92" />
      <text x="150" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">STAGE</text>
      <rect x="146" y="50" width="8" height="60" fill="#FCDBE5" />
      <rect x="100" y="72" width="100" height="56" rx="8" fill="#FCE3EA" />
      <text x="150" y="104" textAnchor="middle" fontSize="11" fontWeight="700" fill="#756A78">アリーナ</text>
      <text x="38" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#756A78">1塁</text>
      <text x="262" y="104" textAnchor="middle" fontSize="10" fontWeight="700" fill="#756A78">3塁</text>
      <circle cx="232" cy="158" r="8" fill="#D6336A" />
      <path d="M232 150 194 52" stroke="#D6336A" strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="232" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#D6336A">あなたの席</text>
    </svg>
  )
}
