import { Icon, type IconName } from '../components/Icon'
import { Card, Pr } from '../components/ui'
import { useStore, type ScreenName } from '../store'

type N = { id: string; kind: '締切' | '交換' | 'PR'; icon: IconName; title: string; body: string; time: string; to: ScreenName; param?: string; event?: string }

const ICON_CLS = { 締切: 'bg-[#FDF0E1] text-[#B86A00]', 交換: 'bg-[#FCE3EA] text-bp-strong', PR: 'bg-[#FFF6DB] text-[#7A4F00]' }

export function News() {
  const { data, go, setSheet } = useStore()
  const recs = data.listings.filter((l) => !l.mine && !l.matched && l.give.oshi === 'ハル').length
  const items: N[] = [
    { id: 'n1', kind: '交換', icon: 'swap', title: `ハルのグッズを譲りたい人が${recs}人います`, body: "交換マッチングのおすすめで条件を確認できます", time: '5分前', to: 'trade' },
    { id: 'n2', kind: '締切', icon: 'ticket', title: '大阪公演 グッズ事前通販の締切は明日', body: '12/19（土）23:59 まで', time: '1時間前', to: 'calendar', event: 'ev5' },
    { id: 'n3', kind: '交換', icon: 'clock', title: 'Kさんとの受け渡しは 1/11 15:00', body: '東京ドーム 22ゲート付近 ・ 前日にリマインドします', time: '3時間前', to: 'trade', param: 'マイ交換' },
    { id: 'n4', kind: 'PR', icon: 'bed', title: '大阪遠征の日程に合う宿があります', body: 'なんばステイホテル 1/23〜2泊 ¥15,600〜', time: '昨日', to: 'venue', param: 'kyocera' },
    { id: 'n5', kind: '締切', icon: 'ticket', title: 'POP UP STORE の整理券抽選は 12/22 まで', body: '渋谷エリア ・ 12/26 開催', time: '昨日', to: 'calendar', event: 'ev1' },
    { id: 'n6', kind: 'PR', icon: 'bag', title: 'トレカ12枚を飾れる収納ケース', body: '推し活グッズの収納・ディスプレイ用品', time: '2日前', to: 'goods', param: 'トレカ' },
    { id: 'n7', kind: 'PR', icon: 'sparkle', title: 'LUMINA が好きな人に人気のアーティスト', body: '新曲「Neon Garden」を試聴できます', time: '3日前', to: 'news' },
  ]
  const open = (n: N) => {
    if (n.event) setSheet({ kind: 'event', id: n.event })
    else if (n.to !== 'news') go(n.to, n.param)
  }
  return (
    <div className="px-5 pb-32">
      <header className="pt-5 pb-3">
        <h1 className="text-[22px] font-extrabold">お知らせ</h1>
      </header>
      <ul className="space-y-2.5">
        {items.map((n) => (
          <li key={n.id}>
            <button onClick={() => open(n)} className="block w-full text-left">
              <Card className={`flex gap-3 ${n.kind === 'PR' ? 'border border-[#F5C542]/50' : ''}`}>
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${ICON_CLS[n.kind]}`}>
                  <Icon name={n.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[11px] font-bold text-bp-sub">
                    {n.kind === 'PR' ? <Pr /> : n.kind} ・ {n.time}
                  </span>
                  <span className="mt-0.5 block text-[14px] font-bold">{n.title}</span>
                  <span className="block text-[12px] text-bp-sub">{n.body}</span>
                </span>
              </Card>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
