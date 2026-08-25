import type { Photo } from '@/content/portfolio'

export default function FilmStrip({ items }: { items: Photo[] }) {
  const visible = items.slice(0, 6)
  return (
    <div className="film-strip" aria-hidden="true">
      <div className="film-strip__track">
        {[...visible, ...visible].map((photo, index) => (
          <figure key={`${photo.src}-${index}`}>
            <span>{String((index % visible.length) + 1).padStart(2, '0')}</span>
            <img src={photo.src} alt="" loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  )
}
