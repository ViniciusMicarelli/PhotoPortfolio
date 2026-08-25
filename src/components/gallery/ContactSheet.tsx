import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { Photo } from '@/content/portfolio'

type Props = {
  items: Photo[]
  labels: { open: string; close: string; previous: string; next: string }
}

export default function ContactSheet({ items, labels }: Props) {
  const [selected, setSelected] = useState<number | null>(null)
  const openerRef = useRef<HTMLButtonElement | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => {
    setSelected(null)
    window.setTimeout(() => openerRef.current?.focus(), 0)
  }, [])
  const previous = useCallback(() => setSelected((value) => value === null ? null : (value - 1 + items.length) % items.length), [items.length])
  const next = useCallback(() => setSelected((value) => value === null ? null : (value + 1) % items.length), [items.length])

  useEffect(() => {
    if (selected === null) return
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
  }, [close, next, previous, selected])

  return (
    <>
      <div className="contact-sheet">
        {items.map((photo, index) => (
          <button
            className={`contact-sheet__item contact-sheet__item--${index + 1}`}
            type="button"
            key={photo.src}
            onClick={(event) => { openerRef.current = event.currentTarget; setSelected(index) }}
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
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[selected].caption}>
          <div className="lightbox__backdrop" onClick={close} />
          <div className="lightbox__frame">
            <img src={items[selected].src} alt={items[selected].alt} />
            <div className="lightbox__caption">
              <span>0{selected + 1} / 0{items.length}</span>
              <strong>{items[selected].caption}</strong>
              <small>{items[selected].location}</small>
            </div>
          </div>
          <button ref={closeRef} className="lightbox__close" type="button" onClick={close} aria-label={labels.close}><X /></button>
          <button className="lightbox__previous" type="button" onClick={previous} aria-label={labels.previous}><ArrowLeft /></button>
          <button className="lightbox__next" type="button" onClick={next} aria-label={labels.next}><ArrowRight /></button>
        </div>
      )}
    </>
  )
}
