import { useState } from 'react'
import { Icon } from '../components/Icon'
import { Card, SectionTitle, Sheet } from '../components/ui'
import { GROUP, MEMBERS, yen } from '../data'
import { useStore } from '../store'
import { TILES } from './tiles'

export function My() {
  const { data, go, openSkin } = useStore()
  const [coupon, setCoupon] = useState(false)
  const goodsN = data.goods.reduce((n, g) => n + g.count, 0)
  const spent = data.expenses.reduce((n, e) => n + e.amount, 0)
  const lives = data.reports.filter((r) => r.mine).length
  return (
    <div className="px-5 pb-32">
      <header className="pt-5 pb-3">
        <h1 className="text-[22px] font-extrabold">マイページ</h1>
      </header>
      <Card className="flex items-center gap-4">
        <span className="flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-bp to-bp-strong text-[24px] font-extrabold text-white">ゆ</span>
        <div className="flex-1">
          <p className="text-[18px] font-extrabold">ゆい</p>
          <p className="mt-0.5 flex items-center gap-1 text-[12px] font-bold text-[#17705D]">
            <Icon name="shield" size={15} /> 本人確認済み
          </p>
          <p className="mt-0.5 text-[12px] text-bp-sub">交換の評価 ★4.9（7回）</p>
        </div>
      </Card>

      <SectionTitle>推しと推し色</SectionTitle>
      <Card>
        <p className="text-[12px] font-bold text-bp-sub">{GROUP}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {MEMBERS.filter((m) => m.name !== GROUP).map((m) => (
            <span key={m.name} className={`flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] font-bold ${m.name === 'ハル' ? 'border-bp-strong bg-bp-soft text-bp-strong' : 'border-bp-line'}`}>
              <span className="size-3 rounded-full" style={{ background: m.color }} />
              {m.name}
              {m.name === 'ハル' && ' ・ 推し'}
            </span>
          ))}
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
        {[
          ['グッズ', `${goodsN}点`],
          ['参戦記録', `${lives}回`],
          ['今月の支出', yen(spent)],
        ].map(([k, v]) => (
          <Card key={k} className="px-2 py-3">
            <p className="text-[11px] font-bold text-bp-sub">{k}</p>
            <p className="mt-0.5 text-[15px] font-extrabold">{v}</p>
          </Card>
        ))}
      </div>

      {openSkin && (
        <>
          <SectionTitle>着せ替え</SectionTitle>
          <button onClick={openSkin} className="block w-full text-left">
            <Card className="flex items-center gap-3">
              <span className="flex gap-1" aria-hidden="true">
                <span className="size-5 rounded-full bg-bp" />
                <span className="size-5 rounded-full bg-bp-strong" />
                <span className="size-5 rounded-full border border-bp-line bg-bp-soft" />
              </span>
              <span className="flex-1 text-[14px] font-bold">テーマカラーと背景の柄を変える</span>
              <Icon name="next" className="text-bp-sub" />
            </Card>
          </button>
        </>
      )}

      <SectionTitle>会場特典</SectionTitle>
      <button onClick={() => setCoupon(true)} className="block w-full text-left">
        <Card className="flex items-center gap-3 bg-gradient-to-r from-bp-soft to-[#FDF0E1]">
          <span className="flex size-11 items-center justify-center rounded-full bg-white text-bp-strong">
            <Icon name="ticket" />
          </span>
          <span className="flex-1">
            <span className="block text-[14px] font-extrabold">POP UP STORE 限定ステッカー</span>
            <span className="text-[12px] text-bp-sub">12/26 会場でスタッフに見せてください</span>
          </span>
          <Icon name="next" className="text-bp-sub" />
        </Card>
      </button>

      <SectionTitle>機能</SectionTitle>
      <Card className="p-0">
        <ul className="divide-y divide-bp-line">
          {TILES.map((t) => (
            <li key={t.name}>
              <button onClick={() => go(t.name)} className="flex h-13 w-full items-center gap-3 px-4 text-left text-[14px] font-bold">
                <span style={{ color: t.fg }}>
                  <Icon name={t.icon} size={20} />
                </span>
                <span className="flex-1">{t.label}</span>
                <Icon name="next" size={18} className="text-bp-sub" />
              </button>
            </li>
          ))}
        </ul>
      </Card>
      {coupon && (
        <Sheet title="会場特典" onClose={() => setCoupon(false)}>
          <div className="rounded-[24px] bg-gradient-to-br from-bp to-bp-strong p-6 text-center text-white">
            <p className="text-[13px] font-bold">LUMINA POP UP STORE</p>
            <p className="mt-1 text-[20px] font-extrabold">限定ステッカー 1枚</p>
            <p className="mt-4 inline-block rounded-2xl bg-white px-5 py-3 text-[28px] font-extrabold tracking-[0.2em] text-bp-ink">OSHI-1226</p>
            <p className="mt-3 text-[12px]">12/26（土）会場レジでこの画面をお見せください</p>
          </div>
          <p className="mt-3 text-center text-[11px] text-bp-sub">特典の内容はモックです</p>
        </Sheet>
      )}
    </div>
  )
}
