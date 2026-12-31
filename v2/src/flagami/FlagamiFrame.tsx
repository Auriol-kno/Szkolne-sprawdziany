import {useLayoutEffect, useRef} from 'react'
import {kv} from '../infra/storage'
import {FLAGAMI_KEY, FLAGAMI_DRAFT, FLAGAMI_SCORES, FLAGAMI_CONFIG} from '../core/flagami'
import {mergeValue} from '../core/sync'
import {syncOn} from '../syncUI'
import {flagamiHTML} from './payload'

const KEYS = [FLAGAMI_KEY, FLAGAMI_DRAFT, FLAGAMI_SCORES]

type Bridge = {
  read: (key: string) => string | null
  write: (key: string, raw: string) => void
  family: () => boolean
  inset: () => number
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
      read: key => KEYS.includes(key) || key === FLAGAMI_CONFIG ? kv.getItem(key) : null,
      write: (key, raw) => {
        if (!KEYS.includes(key)) return
        // synchronizacja mogła w trakcie gry dopisać postęp z drugiego urządzenia: łączymy, nie nadpisujemy
        const now = key === FLAGAMI_DRAFT ? null : kv.getItem(key)
        kv.setItem(key, now && now !== raw ? mergeValue(key, raw, now) : raw)
      },
      family: () => syncOn(),
      inset: () => parseFloat(getComputedStyle(frame).scrollMarginBottom) || 0,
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
    // Gra wypełnia dokładnie obszar pod nagłówkiem. Strona pod nią się nie przewija, więc nic nie jest ucięte.
    const place = () => {
      const edge = [document.querySelector('.top'), document.querySelector('.play-clock')].map(e => e?.getBoundingClientRect().bottom || 0)
      const top = Math.max(0, ...edge) + 'px'
      frame.style.top = top
      frame.style.setProperty('--ft', top)
    }
    document.documentElement.classList.add('ku-flagami')
    window.scrollTo(0, 0)
    place()
    const watch = new ResizeObserver(place)
    for (const e of document.querySelectorAll('.top,.play-clock')) watch.observe(e)
    const timer = setInterval(place, 500)
    window.addEventListener('resize', place)
    return () => {
      watch.disconnect()
      clearInterval(timer)
      window.removeEventListener('resize', place)
      document.documentElement.classList.remove('ku-flagami')
      document.removeEventListener('ku-time-save', lock)
      bridge.onLeave?.()
      delete frame.flagamiHost
    }
  }, [])
  return <iframe ref={ref} className="flagami-frame" title="Flagami – pojedynek z Aero" />
}
