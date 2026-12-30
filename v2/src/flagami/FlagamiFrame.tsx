import {useLayoutEffect, useRef} from 'react'
import {kv} from '../infra/storage'
import {FLAGAMI_KEY, FLAGAMI_DRAFT, FLAGAMI_SCORES} from '../core/flagami'
import {mergeValue} from '../core/sync'
import {syncOn} from '../syncUI'
import {flagamiHTML} from './payload'

const KEYS = [FLAGAMI_KEY, FLAGAMI_DRAFT, FLAGAMI_SCORES]

type Bridge = {
  read: (key: string) => string | null
  write: (key: string, raw: string) => void
  family: () => boolean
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
      read: key => KEYS.includes(key) ? kv.getItem(key) : null,
      write: (key, raw) => {
        if (!KEYS.includes(key)) return
        // synchronizacja mogła w trakcie gry dopisać postęp z drugiego urządzenia: łączymy, nie nadpisujemy
        const now = key === FLAGAMI_DRAFT ? null : kv.getItem(key)
        kv.setItem(key, now && now !== raw ? mergeValue(key, raw, now) : raw)
      },
      family: () => syncOn(),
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
