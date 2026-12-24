import { useCallback, useEffect, useRef, useState } from 'react'
import { PhoneFrame } from '../../shared/PhoneFrame'
import { BottomNav } from '../b/components/BottomNav'
import { Toast } from '../b/components/ui'
import { Calendar } from '../b/screens/Calendar'
import { Coord } from '../b/screens/Coord'
import { EventSheet } from '../b/screens/EventSheet'
import { Goods } from '../b/screens/Goods'
import { Money } from '../b/screens/Money'
import { My } from '../b/screens/My'
import { News } from '../b/screens/News'
import { PlusSheet } from '../b/screens/PlusSheet'
import { Record } from '../b/screens/Record'
import { Trade } from '../b/screens/Trade'
import { Venue } from '../b/screens/Venue'
import { StoreProvider, useStore, type ScreenName } from '../b/store'
import { loadSkin, saveSkin, skinStyle, type Skin } from './skins'
import { SkinSheet } from './SkinSheet'

type Screen = () => React.JSX.Element

// ホーム以外の画面はBのものを使う
const SCREENS: Record<Exclude<ScreenName, 'home'>, Screen> = {
  calendar: Calendar,
  goods: Goods,
  trade: Trade,
  venue: Venue,
  money: Money,
  record: Record,
  coord: Coord,
  news: News,
  my: My,
}

/** 着せ替えのできるスマホ枠。ホームだけをパターンごとに差し替える（CとDで共通） */
export function SkinnedPattern({ label, home }: { label: string; home: Screen }) {
  const [skin, setSkin] = useState<Skin>(loadSkin)
  const [skinOpen, setSkinOpen] = useState(false)
  const change = (s: Skin) => {
    setSkin(s)
    saveSkin(s)
  }
  const openSkin = useCallback(() => setSkinOpen(true), [])
  return (
    <PhoneFrame label={label} style={skinStyle(skin)} className="bg-bp-bg font-round text-bp-ink">
      <StoreProvider openSkin={openSkin}>
        <Shell home={home} />
        {skinOpen && <SkinSheet skin={skin} onChange={change} onClose={() => setSkinOpen(false)} />}
      </StoreProvider>
    </PhoneFrame>
  )
}

function Shell({ home }: { home: Screen }) {
  const { route, sheet } = useStore()
  const main = useRef<HTMLElement>(null)
  const Screen = route.name === 'home' ? home : SCREENS[route.name]
  useEffect(() => {
    main.current?.scrollTo(0, 0)
  }, [route])
  return (
    <>
      <main ref={main} className="h-full overflow-y-auto">
        <Screen key={`${route.name}-${route.param ?? ''}`} />
      </main>
      <BottomNav />
      {sheet?.kind === 'event' && <EventSheet id={sheet.id} />}
      {sheet?.kind === 'plus' && <PlusSheet />}
      <Toast />
    </>
  )
}
