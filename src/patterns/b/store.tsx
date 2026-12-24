import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { INITIAL, type Data } from './data'

export type ScreenName =
  | 'home'
  | 'calendar'
  | 'goods'
  | 'trade'
  | 'venue'
  | 'money'
  | 'record'
  | 'coord'
  | 'news'
  | 'my'

export type Route = { name: ScreenName; param?: string }

/** 下部ナビに出る画面。これらは履歴を積まずに切り替える */
const TAB_SCREENS: ScreenName[] = ['home', 'calendar', 'news', 'my']

export type GlobalSheet = { kind: 'event'; id: string } | { kind: 'plus' } | null

type Store = {
  route: Route
  canBack: boolean
  go: (name: ScreenName, param?: string) => void
  tab: (name: ScreenName) => void
  back: () => void
  /** 履歴を積まずに今の画面を差し替える */
  replace: (name: ScreenName, param?: string) => void
  data: Data
  update: (fn: (d: Data) => Data) => void
  toast: string | null
  notify: (msg: string) => void
  sheet: GlobalSheet
  setSheet: (s: GlobalSheet) => void
  /** 着せ替えを開く（パターンCだけが渡す） */
  openSkin?: () => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children, openSkin }: { children: ReactNode; openSkin?: () => void }) {
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }])
  const [data, setData] = useState<Data>(INITIAL)
  const [toast, setToast] = useState<string | null>(null)
  const [sheet, setSheet] = useState<GlobalSheet>(null)
  const timer = useRef<number | undefined>(undefined)

  const go = useCallback((name: ScreenName, param?: string) => {
    setSheet(null)
    setStack((s) => (TAB_SCREENS.includes(name) ? [{ name, param }] : [...s, { name, param }]))
  }, [])
  const tab = useCallback((name: ScreenName) => {
    setSheet(null)
    setStack([{ name }])
  }, [])
  const replace = useCallback((name: ScreenName, param?: string) => {
    setSheet(null)
    setStack((s) => [...s.slice(0, -1), { name, param }])
  }, [])
  const back = useCallback(() => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)), [])
  const update = useCallback((fn: (d: Data) => Data) => setData(fn), [])
  const notify = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const value = useMemo<Store>(
    () => ({
      route: stack[stack.length - 1],
      canBack: stack.length > 1,
      go,
      tab,
      back,
      replace,
      data,
      update,
      toast,
      notify,
      sheet,
      setSheet,
      openSkin,
    }),
    [stack, go, tab, back, replace, data, update, toast, notify, sheet, openSkin],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('StoreProvider の外で useStore が呼ばれた')
  return s
}
