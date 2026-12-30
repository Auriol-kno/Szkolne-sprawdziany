import {useLayoutEffect, useRef} from 'react'
import {kv} from '../infra/storage'
import {flagamiHTML} from './payload'

export const FLAGAMI_KEY = 'flagami.web.v2'

type Bridge = {
  read: () => string | null
  write: (raw: string) => void
  exit: () => void
  onLeave?: () => void
}
type GameFrame = HTMLIFrameElement & {flagamiHost?: Bridge}

// Only the bundled, locally built game belongs in srcdoc. Never pass user HTML.
export function FlagamiFrame({onBack}: {onBack: () => void}) {
  const ref = useRef<GameFrame | null>(null)
  const back = useRef(onBack)
  useLayoutEffect(() => {back.current = onBack}, [onBack])
  useLayoutEffect(() => {
    const frame = ref.current
    if (!frame) return
    const html = flagamiHTML()
    const bridge: Bridge = {
      read: () => kv.getItem(FLAGAMI_KEY),
      write: raw => kv.setItem(FLAGAMI_KEY, raw),
      exit: () => back.current()
    }
    // Koniec dziennego czasu web: okno blokady przykrywa grę, a React jej nie odmontowuje.
    // Zapisz rozdanie z pozostałym czasem pytania i wróć na trasę; po odblokowaniu działa „Wznów grę”.
    const lock = () => {
      bridge.onLeave?.()
      delete bridge.onLeave
      frame.srcdoc = html
    }
    frame.flagamiHost = bridge
    frame.srcdoc = html
    document.addEventListener('ku-time-save', lock)
    return () => {
      document.removeEventListener('ku-time-save', lock)
      bridge.onLeave?.()
      delete frame.flagamiHost
    }
  }, [])
  return <iframe ref={ref} className="flagami-frame" title="Flagami – pojedynek z Aero" />
}
