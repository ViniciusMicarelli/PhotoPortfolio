import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './CursorController.css'

type CursorTone = 'ink' | 'paper' | 'clay'

const surfaceTone: Record<string, CursorTone> = {
  light: 'ink', dark: 'paper', accent: 'clay',
}

export default function CursorController() {
  const rootRef = useRef<HTMLDivElement>(null)
  const pointRef = useRef({ x: 0, y: 0, ready: false })
  const [tone, setTone] = useState<CursorTone>('paper')
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)

  useEffect(() => {
    const cursor = rootRef.current
    if (!cursor) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    document.documentElement.classList.add('has-custom-cursor')
    const moveX = gsap.quickTo(cursor, 'x', { duration: 0.16, ease: 'power3.out' })
    const moveY = gsap.quickTo(cursor, 'y', { duration: 0.16, ease: 'power3.out' })

    let refreshFrame = 0

    const toneFromBackground = (elements: Element[]): CursorTone => {
      for (const element of elements) {
        let current: Element | null = element
        while (current && current !== document.documentElement) {
          const match = getComputedStyle(current).backgroundColor.match(/[\d.]+/g)?.map(Number)
          if (match && match.length >= 3 && (match[3] ?? 1) > .35) {
            const [red, green, blue] = match
            const luminance = (.2126 * red + .7152 * green + .0722 * blue) / 255
            return luminance > .54 ? 'ink' : 'paper'
          }
          current = current.parentElement
        }
      }
      return 'paper'
    }

    const refreshAtPoint = () => {
      refreshFrame = 0
      const point = pointRef.current
      if (!point.ready) return
      const elements = document.elementsFromPoint(point.x, point.y)
        .filter((element) => !cursor.contains(element))
      const target = elements
        .map((element) => element.closest<HTMLElement>('[data-cursor-target]'))
        .find(Boolean)
      const themedSurface = elements
        .map((element) => element.closest<HTMLElement>('[data-cursor-theme]'))
        .find(Boolean)

      setTone(themedSurface
        ? (surfaceTone[themedSurface.dataset.cursorTheme ?? 'dark'] ?? 'paper')
        : toneFromBackground(elements))
      setActive(Boolean(target))
      setLabel(target?.dataset.cursorLabel ?? '')
    }

    const requestRefresh = () => {
      if (!refreshFrame) refreshFrame = window.requestAnimationFrame(refreshAtPoint)
    }

    const onMove = (event: PointerEvent) => {
      document.documentElement.classList.add('has-custom-cursor')
      moveX(event.clientX)
      moveY(event.clientY)
      cursor.classList.add('is-visible')
      pointRef.current = { x: event.clientX, y: event.clientY, ready: true }
      refreshAtPoint()
    }
    const onLeave = () => cursor.classList.remove('is-visible')
    const onDown = () => cursor.classList.add('is-pressed')
    const onUp = () => cursor.classList.remove('is-pressed')
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      cursor.classList.remove('is-visible')
      document.documentElement.classList.remove('has-custom-cursor')
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', requestRefresh, { passive: true, capture: true })
    window.addEventListener('resize', requestRefresh, { passive: true })

    return () => {
      if (refreshFrame) window.cancelAnimationFrame(refreshFrame)
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', requestRefresh, { capture: true })
      window.removeEventListener('resize', requestRefresh)
    }
  }, [])

  return (
    <div ref={rootRef} className={`brand-cursor tone-${tone} ${active ? 'is-active' : ''}`} aria-hidden="true">
      <span className="brand-cursor__dot" />
      <svg className="brand-cursor__aperture" viewBox="0 0 48 48">
        <circle className="brand-cursor__rim" cx="24" cy="24" r="18" />
        <circle className="brand-cursor__iris" cx="24" cy="24" r="7" />
        <g className="brand-cursor__blades">
          <path d="M24 6v11M39.6 15l-9.5 5.5M39.6 33l-9.5-5.5M24 42V31M8.4 33l9.5-5.5M8.4 15l9.5 5.5" />
        </g>
      </svg>
      <span className="brand-cursor__label">{label}</span>
    </div>
  )
}
