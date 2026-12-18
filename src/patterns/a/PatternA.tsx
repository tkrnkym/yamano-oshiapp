import { useState, type CSSProperties } from 'react'
import { PhoneFrame } from '../../shared/PhoneFrame'
import { BottomNav } from './components/BottomNav'
import { Goods } from './screens/Goods'
import { Home } from './screens/Home'
import { Import } from './screens/Import'
import { Live } from './screens/Live'
import { Trade } from './screens/Trade'
import { OSHI, type Screen } from './types'

export function PatternA() {
  const [screen, setScreen] = useState<Screen>('home')
  const [oshiId, setOshiId] = useState('all')
  const oshi = OSHI.find((o) => o.id === oshiId) ?? OSHI[0]

  return (
    // 推し色をアクセントのCSS変数に流し込む
    <PhoneFrame
      label="パターンA ・ 提案"
      style={{ '--color-accent': oshi.color } as CSSProperties}
      className="bg-white font-sans text-navy"
    >
        {screen === 'import' ? (
          <Import go={setScreen} />
        ) : (
          <>
            <main className="h-full overflow-y-auto px-5 pt-6 pb-28">
              {screen === 'home' && <Home go={setScreen} oshiId={oshiId} setOshiId={setOshiId} />}
              {screen === 'live' && <Live go={setScreen} />}
              {screen === 'goods' && <Goods go={setScreen} />}
              {screen === 'trade' && <Trade go={setScreen} />}
            </main>
            <BottomNav current={screen} go={setScreen} />
          </>
        )}
    </PhoneFrame>
  )
}
