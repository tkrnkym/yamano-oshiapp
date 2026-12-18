import { Icon } from '../components/Icon'
import { GhostBtn, PrimaryBtn, Sheet, Tag } from '../components/ui'
import { daysUntil, mdw } from '../data'
import { useStore } from '../store'

/** 予定の詳細。遠征プランと共有、会場情報への入口 */
export function EventSheet({ id }: { id: string }) {
  const { data, update, setSheet, notify, go } = useStore()
  const e = data.events.find((x) => x.id === id)
  if (!e) return null
  const close = () => setSheet(null)
  const d = daysUntil(e.date)
  const share = () => {
    update((s) => ({
      ...s,
      events: s.events.map((x) => (x.plan && x.plan === e.plan ? { ...x, shared: Array.from(new Set([...(x.shared ?? []), 'りな'])) } : x)),
    }))
    notify('共有リンクをコピーしました（モック）')
  }
  return (
    <Sheet title="予定の詳細" onClose={close}>
      <div className="flex items-center gap-2">
        <Tag type={e.type} />
        <span className="text-[12px] font-bold text-bp-sub">{d === 0 ? '今日' : d > 0 ? `あと${d}日` : '終了'}</span>
      </div>
      <p className="mt-2 text-[18px] font-extrabold">{e.title}</p>
      <dl className="mt-3 space-y-2 text-[14px]">
        <Row icon="calendar" label="日付" value={mdw(e.date)} />
        <Row icon="clock" label="時間" value={e.time} />
        <Row icon="pin" label="場所" value={e.place} />
      </dl>

      {e.plan && (
        <div className="mt-4 rounded-[20px] bg-[#EEF9F5] p-4">
          <p className="text-[14px] font-extrabold text-[#17705D]">遠征プラン</p>
          <dl className="mt-2 space-y-2 text-[13px]">
            <Row icon="train" label="交通" value={e.plan.move} />
            <Row icon="bed" label="宿" value={e.plan.stay} />
            <Row icon="memo" label="メモ" value={e.plan.memo} />
          </dl>
          {e.shared && (
            <p className="mt-3 text-[12px] text-bp-sub">共有中：{e.shared.join('、')}</p>
          )}
        </div>
      )}

      <div className="mt-5 space-y-2.5">
        {e.plan && (
          <PrimaryBtn onClick={share}>
            <Icon name="share" size={18} /> 友達とシェア
          </PrimaryBtn>
        )}
        {e.venueId && (
          <GhostBtn className="w-full" onClick={() => go('venue', e.venueId)}>
            <Icon name="venue" size={18} /> 会場情報を見る
          </GhostBtn>
        )}
        {e.type === 'ライブ' && (
          <GhostBtn className="w-full" onClick={() => go('coord')}>
            <Icon name="shirt" size={18} /> この日のコーデ
          </GhostBtn>
        )}
      </div>
    </Sheet>
  )
}

function Row({ icon, label, value }: { icon: 'calendar' | 'clock' | 'pin' | 'train' | 'bed' | 'memo'; label: string; value: string }) {
  return (
    <div className="flex gap-2.5">
      <dt className="flex shrink-0 items-center gap-1.5 text-bp-sub">
        <Icon name={icon} size={17} />
        <span className="sr-only">{label}</span>
      </dt>
      <dd className="font-bold">{value}</dd>
    </div>
  )
}
