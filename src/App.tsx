import { useState, type CSSProperties } from 'react'
import { BottomNav } from './components/BottomNav'
import { Goods } from './screens/Goods'
import { Home } from './screens/Home'
import { Import } from './screens/Import'
import { Live } from './screens/Live'
import { Trade } from './screens/Trade'
import { OSHI, type Screen } from './types'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [oshiId, setOshiId] = useState('all')
  const oshi = OSHI.find((o) => o.id === oshiId) ?? OSHI[0]

  return (
    <div className="flex min-h-dvh items-center justify-center sm:py-8">
      {/* 推し色をアクセントのCSS変数に流し込む */}
      <div
        style={{ '--color-accent': oshi.color } as CSSProperties}
        className="relative h-dvh w-full max-w-[390px] overflow-hidden bg-white sm:h-[844px] sm:rounded-[36px] sm:shadow-2xl"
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
      </div>
    </div>
  )
}
