import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './CursorController.css'

type CursorTone = 'ink' | 'paper' | 'clay'

const surfaceTone: Record<string, CursorTone> = {
  light: 'ink', dark: 'paper', accent: 'clay',
}

export default function CursorController() {
  const rootRef = useRef<HTMLDivElement>(null)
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

    const onMove = (event: PointerEvent) => {
      document.documentElement.classList.add('has-custom-cursor')
      moveX(event.clientX)
      moveY(event.clientY)
      cursor.classList.add('is-visible')

      const target = (event.target as Element | null)?.closest<HTMLElement>('[data-cursor-target]')
      const surface = document.elementFromPoint(event.clientX, event.clientY)
        ?.closest<HTMLElement>('[data-cursor-theme]')
      setTone(surfaceTone[surface?.dataset.cursorTheme ?? 'dark'] ?? 'paper')
      setActive(Boolean(target))
      setLabel(target?.dataset.cursorLabel ?? '')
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

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('keydown', onKey)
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
