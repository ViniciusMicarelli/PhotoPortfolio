import { useEffect, useState } from 'react'
import { Aperture, Menu, X } from 'lucide-react'
import GooeyNav from '@/components/effects/gooey-nav/GooeyNav'
import type { Locale, PortfolioContent } from '@/content/portfolio'

type Props = {
  content: PortfolioContent
  onLocaleChange: (locale: Locale) => void
}

export default function SiteHeader({ content, onLocaleChange }: Props) {
  const [open, setOpen] = useState(false)
  const nextLocale: Locale = content.locale === 'pt' ? 'en' : 'pt'

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <header className="site-header" data-hero-intro>
      <a className="brand-lockup" href="#inicio" data-cursor-target data-cursor-label={content.labels.cursorTop}>
        <span className="brand-lockup__mark"><Aperture aria-hidden="true" size={18} strokeWidth={1.4} /></span>
        <span>
          <strong>{content.brand.name}</strong>
          <small>{content.brand.descriptor}</small>
        </span>
      </a>

      <div className="desktop-navigation" aria-label={content.labels.navigation}>
        <GooeyNav
          items={content.nav.slice(1)}
          particleCount={7}
          particleDistances={[44, 7]}
          particleR={52}
          initialActiveIndex={0}
          animationTime={430}
          timeVariance={120}
          colors={[1, 2, 1, 3]}
        />
      </div>

      <div className="header-actions">
        <button
          className="locale-switcher"
          type="button"
          onClick={() => onLocaleChange(nextLocale)}
          aria-label={content.languageLabel}
          data-cursor-target
        >
          <span className={content.locale === 'pt' ? 'is-current' : ''}>PT</span>
          <i aria-hidden="true" />
          <span className={content.locale === 'en' ? 'is-current' : ''}>EN</span>
        </button>
        <button
          className="mobile-menu-trigger"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? content.closeLabel : content.menuLabel}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <p>{content.brand.descriptor}</p>
        <nav aria-label={content.labels.navigation}>
          {content.nav.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span>0{index + 1}</span>{item.label}
            </a>
          ))}
        </nav>
        <small>© 2026 · {content.brand.name}</small>
      </div>
    </header>
  )
}
