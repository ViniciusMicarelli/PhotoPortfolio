import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Photo } from '@/content/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type Props = {
  items: Photo[]
  labels: { open: string; close: string; previous: string; next: string; navigation: string }
}

export default function ContactSheet({ items, labels }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const isOpen = selected !== null
  const rootRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const captionRef = useRef<HTMLDivElement>(null)
  const directionRef = useRef(0)
  const animatingRef = useRef(false)
  const transitionRef = useRef<gsap.core.Timeline | null>(null)
  const pointerStartRef = useRef({ x: 0, y: 0 })
  const lastWheelRef = useRef(0)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || reduced) return
    const cards = gsap.utils.toArray<HTMLElement>('.contact-sheet__item', root)
    const mobile = window.matchMedia('(max-width: 760px)').matches
    const context = gsap.context(() => {
      gsap.fromTo(cards,
        { autoAlpha: 0, y: mobile ? 42 : 72, rotateZ: mobile ? 0 : -.45 },
        {
          autoAlpha: 1,
          y: 0,
          rotateZ: 0,
          duration: mobile ? .78 : .95,
          stagger: mobile ? .065 : .085,
          ease: 'power4.out',
          scrollTrigger: { trigger: root, start: 'top 86%', once: true },
        },
      )
    }, root)
    return () => context.revert()
  }, [items, reduced])

  const finishClose = useCallback(() => {
    setSelected(null)
    animatingRef.current = false
    transitionRef.current = null
    window.setTimeout(() => openerRef.current?.focus(), 0)
  }, [])

  const close = useCallback(() => {
    transitionRef.current?.kill()
    transitionRef.current = null
    if (reduced || !frameRef.current || !backdropRef.current) {
      finishClose()
      return
    }
    gsap.killTweensOf([frameRef.current, backdropRef.current])
    gsap.timeline({ onComplete: finishClose })
      .to(frameRef.current, { autoAlpha: 0, scale: .975, y: 18, duration: .28, ease: 'power2.in' }, 0)
      .to(backdropRef.current, { opacity: 0, duration: .34, ease: 'power2.inOut' }, 0)
  }, [finishClose, reduced])

  const navigate = useCallback((direction: -1 | 1) => {
    if (animatingRef.current) return
    directionRef.current = direction

    const update = () => setSelected((value) => value === null ? null : (value + direction + items.length) % items.length)
    if (reduced || !imageRef.current) {
      update()
      return
    }

    animatingRef.current = true
    transitionRef.current = gsap.timeline({ onComplete: update })
      .to(imageRef.current, {
        autoAlpha: 0,
        x: direction > 0 ? -72 : 72,
        scale: .975,
        filter: 'blur(8px)',
        duration: .3,
        ease: 'power3.in',
      }, 0)
      .to(captionRef.current, { autoAlpha: 0, x: direction > 0 ? -24 : 24, duration: .22, ease: 'power2.in' }, 0)
  }, [items.length, reduced])

  const previous = useCallback(() => navigate(-1), [navigate])
  const next = useCallback(() => navigate(1), [navigate])

  useLayoutEffect(() => {
    if (selected === null || !frameRef.current || !imageRef.current) return
    const direction = directionRef.current

    if (direction === 0) {
      if (reduced) {
        gsap.set([backdropRef.current, frameRef.current, imageRef.current, captionRef.current], { clearProps: 'all' })
        return
      }
      transitionRef.current = gsap.timeline({ onComplete: () => { animatingRef.current = false; transitionRef.current = null } })
        .fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: .42, ease: 'power2.out' }, 0)
        .fromTo(frameRef.current, { autoAlpha: 0, scale: .97, y: 24 }, { autoAlpha: 1, scale: 1, y: 0, duration: .66, ease: 'power4.out' }, .08)
        .fromTo(imageRef.current, { filter: 'blur(10px)' }, { filter: 'blur(0px)', duration: .7, ease: 'power2.out' }, .12)
      return
    }

    if (reduced) {
      animatingRef.current = false
      return
    }
    transitionRef.current = gsap.timeline({ onComplete: () => { animatingRef.current = false; transitionRef.current = null } })
      .fromTo(imageRef.current,
        { autoAlpha: 0, x: direction > 0 ? 72 : -72, scale: .975, filter: 'blur(8px)' },
        { autoAlpha: 1, x: 0, scale: 1, filter: 'blur(0px)', duration: .62, ease: 'power4.out' },
        0,
      )
      .fromTo(captionRef.current,
        { autoAlpha: 0, x: direction > 0 ? 24 : -24 },
        { autoAlpha: 1, x: 0, duration: .48, ease: 'power3.out' },
        .12,
      )
  }, [reduced, selected])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [close, isOpen, next, previous])

  const open = (index: number, button: HTMLButtonElement) => {
    openerRef.current = button
    directionRef.current = 0
    animatingRef.current = false
    setSelected(index)
  }

  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.max(Math.abs(event.deltaX), Math.abs(event.deltaY)) < 18) return
    event.preventDefault()
    const now = performance.now()
    if (now - lastWheelRef.current < 520) return
    lastWheelRef.current = now
    navigate((Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX) > 0 ? 1 : -1)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerStartRef.current = { x: event.clientX, y: event.clientY }
  }

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const deltaX = event.clientX - pointerStartRef.current.x
    const deltaY = event.clientY - pointerStartRef.current.y
    const dominant = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY
    if (Math.abs(dominant) < 48) return
    navigate(dominant < 0 ? 1 : -1)
  }

  return (
    <>
      <div ref={rootRef} className="contact-sheet">
        {items.map((photo, index) => (
          <button
            className={`contact-sheet__item contact-sheet__item--${index + 1}`}
            type="button"
            key={photo.src}
            onClick={(event) => open(index, event.currentTarget)}
            aria-label={`${labels.open}: ${photo.caption}`}
            data-cursor-target
            data-cursor-label={labels.open.split(' ')[0]}
          >
            <span className="contact-sheet__image">
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </span>
            <span className="contact-sheet__meta"><i>0{index + 1}</i><b>{photo.caption}</b><small>{photo.location}</small></span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[selected].caption} onWheel={handleWheel} data-cursor-theme="dark">
          <div ref={backdropRef} className="lightbox__backdrop" onClick={close} />
          <div ref={frameRef} className="lightbox__frame" onPointerDown={handlePointerDown} onPointerUp={handlePointerUp}>
            <div className="lightbox__media">
              <img ref={imageRef} src={items[selected].src} alt={items[selected].alt} draggable={false} />
            </div>
            <div ref={captionRef} className="lightbox__caption" aria-live="polite">
              <span>0{selected + 1} / 0{items.length}</span>
              <strong>{items[selected].caption}</strong>
              <small>{items[selected].location}</small>
            </div>
          </div>
          <p className="lightbox__hint">{labels.navigation}</p>
          <button ref={closeRef} className="lightbox__close" type="button" onClick={close} aria-label={labels.close} data-cursor-target><X /></button>
          <button className="lightbox__previous" type="button" onClick={previous} aria-label={labels.previous} data-cursor-target><ArrowLeft /></button>
          <button className="lightbox__next" type="button" onClick={next} aria-label={labels.next} data-cursor-target><ArrowRight /></button>
        </div>
      )}
    </>
  )
}
