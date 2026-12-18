import { useEffect, useRef } from 'react'
import { PhoneFrame } from '../../shared/PhoneFrame'
import { BottomNav } from './components/BottomNav'
import { Toast } from './components/ui'
import { Calendar } from './screens/Calendar'
import { Coord } from './screens/Coord'
import { EventSheet } from './screens/EventSheet'
import { Goods } from './screens/Goods'
import { Home } from './screens/Home'
import { Money } from './screens/Money'
import { My } from './screens/My'
import { News } from './screens/News'
import { PlusSheet } from './screens/PlusSheet'
import { Record } from './screens/Record'
import { Trade } from './screens/Trade'
import { Venue } from './screens/Venue'
import { StoreProvider, useStore, type ScreenName } from './store'

const SCREENS: Record<ScreenName, () => React.JSX.Element> = {
  home: Home,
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

export function PatternB() {
  return (
    <PhoneFrame label="パターンB ・ 先方イメージ" className="bg-bp-bg font-round text-bp-ink">
      <StoreProvider>
        <Shell />
      </StoreProvider>
    </PhoneFrame>
  )
}

function Shell() {
  const { route, sheet } = useStore()
  const main = useRef<HTMLElement>(null)
  const Screen = SCREENS[route.name]
  // 画面が変わったら先頭から表示する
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
