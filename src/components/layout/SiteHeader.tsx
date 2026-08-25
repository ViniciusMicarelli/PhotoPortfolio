import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Aperture, Menu, X } from 'lucide-react'
import { gsap } from 'gsap'
import GooeyNav from '@/components/effects/gooey-nav/GooeyNav'
import type { Locale, PortfolioContent } from '@/content/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

type Props = {
  content: PortfolioContent
  onLocaleChange: (locale: Locale) => void
}

export default function SiteHeader({ content, onLocaleChange }: Props) {
  const [open, setOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('#inicio')
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const nextLocale: Locale = content.locale === 'pt' ? 'en' : 'pt'
  const desktopItems = content.nav.filter((item) => item.href !== '#inicio')
  const activeDesktopIndex = desktopItems.findIndex((item) => item.href === activeHref)
  const activeMobileIndex = Math.max(0, content.nav.findIndex((item) => item.href === activeHref))

  useEffect(() => {
    let frame = 0
    const updateActiveSection = () => {
      frame = 0
      const marker = Math.min(window.innerHeight * 0.34, 300)
      let current = content.nav[0]?.href ?? '#inicio'

      content.nav.forEach((item) => {
        const section = document.querySelector<HTMLElement>(item.href)
        if (section && section.getBoundingClientRect().top <= marker) current = item.href
      })

      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = content.nav.at(-1)?.href ?? current
      }
      setActiveHref((previous) => previous === current ? previous : current)
    }
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [content.nav])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', close)
    }
  }, [open])

  useLayoutEffect(() => {
    const menu = menuRef.current
    if (!menu) return
    const links = gsap.utils.toArray<HTMLElement>('[data-mobile-menu-link]', menu)
    const meta = gsap.utils.toArray<HTMLElement>('[data-mobile-menu-meta]', menu)
    gsap.killTweensOf([menu, ...links, ...meta])

    if (reduced) {
      gsap.set(menu, { autoAlpha: open ? 1 : 0, clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)', pointerEvents: open ? 'auto' : 'none' })
      gsap.set([...links, ...meta], { opacity: open ? 1 : 0, y: 0, yPercent: 0, rotateX: 0 })
      return
    }

    if (open) {
      gsap.timeline({ onComplete: () => links[0]?.focus() })
        .set(menu, { visibility: 'visible', pointerEvents: 'auto' })
        .fromTo(menu,
          { autoAlpha: 0, clipPath: 'inset(0 0 100% 0 round 0 0 1.5rem 1.5rem)' },
          { autoAlpha: 1, clipPath: 'inset(0 0 0% 0 round 0px)', duration: .68, ease: 'power4.inOut' },
        )
        .fromTo(meta, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45, stagger: .08, ease: 'power3.out' }, .25)
        .fromTo(links,
          { opacity: 0, yPercent: 110, rotateX: -18 },
          { opacity: 1, yPercent: 0, rotateX: 0, duration: .62, stagger: .055, ease: 'power4.out' },
          .3,
        )
      return
    }

    gsap.timeline()
      .to(links, { opacity: 0, y: -12, duration: .2, stagger: .02, ease: 'power2.in' })
      .to(meta, { opacity: 0, duration: .18 }, 0)
      .to(menu, { autoAlpha: 0, clipPath: 'inset(0 0 100% 0)', duration: .42, ease: 'power3.inOut' }, .05)
      .set(menu, { pointerEvents: 'none' })
  }, [content.locale, open, reduced])

  const handleMenuLink = (href: string) => {
    setActiveHref(href)
    setOpen(false)
  }

  const mobileMenu = (
    <div
      id="mobile-menu"
      ref={menuRef}
      className={`mobile-menu ${open ? 'is-open' : ''}`}
      aria-hidden={!open}
      data-cursor-theme="dark"
    >
      <div className="mobile-menu__atmosphere" aria-hidden="true" />
      <div className="mobile-menu__meta" data-mobile-menu-meta>
        <p>{content.brand.descriptor}</p>
        <span>{content.nav[activeMobileIndex]?.label}</span>
      </div>
      <nav aria-label={content.labels.navigation}>
        {content.nav.map((item, index) => (
          <div className="mobile-menu__link-wrap" key={item.href}>
            <a
              className={activeHref === item.href ? 'is-active' : ''}
              href={item.href}
              onClick={() => handleMenuLink(item.href)}
              tabIndex={open ? 0 : -1}
              aria-current={activeHref === item.href ? 'location' : undefined}
              data-mobile-menu-link
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.label}</strong>
              <i aria-hidden="true" />
            </a>
          </div>
        ))}
      </nav>
      <div className="mobile-menu__footer" data-mobile-menu-meta>
        <small>© 2026 · {content.brand.name}</small>
        <span>{String(activeMobileIndex + 1).padStart(2, '0')} / {String(content.nav.length).padStart(2, '0')}</span>
      </div>
    </div>
  )

  return (
    <>
      <header className="site-header" data-hero-intro>
        <a className="brand-lockup" href="#inicio" onClick={() => setActiveHref('#inicio')} data-cursor-target data-cursor-label={content.labels.cursorTop}>
          <span className="brand-lockup__mark"><Aperture aria-hidden="true" size={18} strokeWidth={1.4} /></span>
          <span>
            <strong>{content.brand.name}</strong>
            <small>{content.brand.descriptor}</small>
          </span>
        </a>

        <div className="desktop-navigation" aria-label={content.labels.navigation}>
          <GooeyNav
            items={desktopItems}
            particleCount={7}
            particleDistances={[44, 7]}
            particleR={52}
            initialActiveIndex={-1}
            activeIndex={activeDesktopIndex}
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
            ref={triggerRef}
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
      </header>
      {createPortal(mobileMenu, document.body)}
    </>
  )
}
