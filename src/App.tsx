import { PatternA } from './patterns/a/PatternA'
import { PatternB } from './patterns/b/PatternB'
import { useHashRoute } from './shared/useHashRoute'
import { Top } from './Top'

export default function App() {
  const route = useHashRoute()
  if (route === 'a') return <PatternA />
  if (route === 'b') return <PatternB />
  return <Top />
}
