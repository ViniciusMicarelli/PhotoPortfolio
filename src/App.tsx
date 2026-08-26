import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Aperture, AtSign, Mail } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BorderGlow from '@/components/effects/border-glow/BorderGlow'
import TrueFocus from '@/components/effects/true-focus/TrueFocus'
import ContactSheet from '@/components/gallery/ContactSheet'
import FilmStrip from '@/components/gallery/FilmStrip'
import StoryStack from '@/components/gallery/StoryStack'
import CursorController from '@/components/layout/CursorController'
import SiteHeader from '@/components/layout/SiteHeader'
import AnimatedTitle from '@/components/motion/AnimatedTitle'
import Reveal from '@/components/motion/Reveal'
import NearViewport from '@/components/shared/NearViewport'
import LazyCameraScene from '@/components/three/LazyCameraScene'
import { portfolioContent, portfolioImages, type Locale } from '@/content/portfolio'

gsap.registerPlugin(ScrollTrigger)

const MorphSlider = lazy(() => import('@/components/effects/morph-slider/MorphSlider'))
const MetaBalls = lazy(() => import('@/components/effects/meta-balls/MetaBalls'))
const HalftoneReveal = lazy(() => import('@/components/effects/halftone-reveal/HalftoneReveal'))

function localeFromPath(): Locale {
  return window.location.pathname.toLowerCase().startsWith('/en') ? 'en' : 'pt'
}

function App() {
  const pageRef = useRef<HTMLDivElement>(null)
  const [locale, setLocale] = useState<Locale>(localeFromPath)
  const content = portfolioContent[locale]

  useEffect(() => {
    const update = () => setLocale(localeFromPath())
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title = content.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description)
    const setLink = (selector: string, attributes: Record<string, string>) => {
      let link = document.head.querySelector<HTMLLinkElement>(selector)
      if (!link) {
        link = document.createElement('link')
        document.head.appendChild(link)
      }
      Object.entries(attributes).forEach(([name, value]) => link?.setAttribute(name, value))
    }
    const setMeta = (selector: string, attributes: Record<string, string>) => {
      let meta = document.head.querySelector<HTMLMetaElement>(selector)
      if (!meta) {
        meta = document.createElement('meta')
        document.head.appendChild(meta)
      }
      Object.entries(attributes).forEach(([name, value]) => meta?.setAttribute(name, value))
    }
    setLink('link[rel="canonical"]', { rel: 'canonical', href: `${window.location.origin}/${locale}` })
    setLink('link[rel="alternate"][hreflang="pt-BR"]', { rel: 'alternate', hreflang: 'pt-BR', href: `${window.location.origin}/pt` })
    setLink('link[rel="alternate"][hreflang="en"]', { rel: 'alternate', hreflang: 'en', href: `${window.location.origin}/en` })
    const socialImage = `${window.location.origin}/og.png`
    setMeta('meta[property="og:title"]', { property: 'og:title', content: content.meta.title })
    setMeta('meta[property="og:description"]', { property: 'og:description', content: content.meta.description })
    setMeta('meta[property="og:image"]', { property: 'og:image', content: socialImage })
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: content.meta.title })
    setMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: content.meta.description })
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: socialImage })
  }, [content, locale])

  const changeLocale = (next: Locale) => {
    const hash = window.location.hash
    window.history.pushState({}, '', `${next === 'pt' ? '/pt' : '/en'}${hash}`)
    setLocale(next)
  }

  useLayoutEffect(() => {
    const page = pageRef.current
    if (!page) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power4.out' } })
      intro
        .fromTo('.hero__image', { scale: 1.12, filter: 'blur(10px)' }, { scale: 1, filter: 'blur(0px)', duration: 1.8, ease: 'power3.out' }, 0)
        .fromTo('.hero__curtain', { scaleY: 1 }, { scaleY: 0, duration: 1.45, transformOrigin: 'top', ease: 'power4.inOut' }, .08)
        .fromTo('[data-hero-intro]', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .86, stagger: .12 }, .48)
        .fromTo('.hero__focus .focus-word', { opacity: 0, yPercent: 80, rotateX: -35 }, { opacity: 1, yPercent: 0, rotateX: 0, duration: .92, stagger: .1 }, .66)

      gsap.to('.hero__image', { scale: 1.08, yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.hero__copy', { yPercent: 22, opacity: .08, ease: 'none', scrollTrigger: { trigger: '.hero', start: '32% top', end: 'bottom top', scrub: true } })
      gsap.to('.hero__scroll svg', { y: 7, duration: 1.1, repeat: -1, yoyo: true, ease: 'sine.inOut' })

      gsap.fromTo('.manifesto__image img', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.fromTo('.manifesto__rule', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'center center', scrub: true } })
      gsap.fromTo('.process__line-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.process__steps', start: 'top 70%', end: 'bottom 45%', scrub: true } })
      gsap.fromTo('.about__portrait img', { scale: 1.1, yPercent: -3 }, { scale: 1.02, yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: true } })

      const progress = document.querySelector<HTMLElement>('.reading-progress__bar')
      if (progress) {
        gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: page, start: 'top top', end: 'bottom bottom', scrub: .15 } })
      }

      const refresh = () => ScrollTrigger.refresh()
      document.fonts?.ready.then(refresh)
      window.addEventListener('load', refresh, { once: true })
    }, page)

    return () => context.revert()
  }, [locale])

  return (
    <div ref={pageRef} className="portfolio" data-locale={locale}>
      <CursorController />
      <div className="reading-progress" aria-hidden="true"><span className="reading-progress__bar" /></div>
      <SiteHeader content={content} onLocaleChange={changeLocale} />

      <main>
        <section id="inicio" className="hero" data-cursor-theme="dark" aria-labelledby="hero-title">
          <div className="hero__media">
            <img className="hero__image" src={portfolioImages.hero} alt={content.manifesto.imageAlt} fetchPriority="high" />
            <div className="hero__wash" aria-hidden="true" />
            <div className="hero__curtain" aria-hidden="true" />
          </div>
          <div className="hero__copy">
            <p className="hero__eyebrow" data-hero-intro>{content.hero.eyebrow}</p>
            <div id="hero-title" className="hero__focus" data-hero-intro>
              <TrueFocus
                sentence={content.hero.focusWords}
                manualMode={false}
                blurAmount={7}
                borderColor="#b86d52"
                glowColor="rgba(184, 109, 82, .36)"
                animationDuration={0.62}
                pauseBetweenAnimations={1.18}
              />
            </div>
            <div className="hero__nameplate" data-hero-intro>
              <div><small>{content.hero.nameLabel}</small><strong>{content.brand.name}</strong></div>
              <p>{content.hero.note}</p>
            </div>
          </div>
          <a className="hero__scroll" href="#manifesto" data-hero-intro data-cursor-target data-cursor-label={content.labels.cursorScroll}>
            <span>{content.hero.cta}</span><ArrowDown aria-hidden="true" size={17} />
          </a>
          <p className="hero__frame" aria-hidden="true">{content.hero.frame}</p>
        </section>

        <section id="manifesto" className="manifesto" data-cursor-theme="light" aria-labelledby="manifesto-title">
          <div className="chapter-index"><span>01</span><i /> <small>{content.labels.manifesto}</small></div>
          <Reveal className="manifesto__heading" from="left">
            <p className="eyebrow">{content.manifesto.eyebrow}</p>
            <AnimatedTitle id="manifesto-title" lines={content.manifesto.lines} className="display-title display-title--manifesto" />
          </Reveal>
          <div className="manifesto__rule" aria-hidden="true" />
          <Reveal className="manifesto__body" from="right">
            <figure className="manifesto__image" data-cursor-theme="dark" data-cursor-target data-cursor-label={content.labels.cursorView}>
              <img src={portfolioImages.manifesto} alt={content.manifesto.imageAlt} loading="lazy" />
              <figcaption><span>02 / 08</span>{content.manifesto.caption}</figcaption>
            </figure>
            <p>{content.manifesto.copy}</p>
          </Reveal>
        </section>

        <section className="camera-chapter" data-cursor-theme="dark" aria-labelledby="camera-title">
          <div className="camera-chapter__copy">
            <Reveal from="left">
              <p className="eyebrow eyebrow--light">{content.camera.eyebrow}</p>
              <AnimatedTitle id="camera-title" lines={content.camera.title} className="display-title display-title--camera" />
              <p className="camera-chapter__intro">{content.camera.copy}</p>
            </Reveal>
            <div className="camera-chapter__fragments">
              {content.camera.fragments.map((fragment, index) => (
                <Reveal from={index % 2 ? 'right' : 'left'} delay={index * .06} key={fragment}>
                  <span>0{index + 1}</span><p>{fragment}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="camera-chapter__stage" from="right">
            <LazyCameraScene
              loadingLabel={content.camera.loading}
              failureLabel={content.camera.failure}
              retryLabel={content.camera.retry}
              ariaLabel={content.camera.aria}
            />
            <p className="camera-chapter__instruction"><Aperture size={14} aria-hidden="true" />{content.camera.instruction}</p>
          </Reveal>
          <p className="camera-chapter__caption" aria-hidden="true">{content.camera.caption}</p>
        </section>

        <section id="historias" className="stories" data-cursor-theme="light" aria-labelledby="stories-title">
          <div className="stories__intro">
            <Reveal from="left"><p className="eyebrow">{content.stories.eyebrow}</p></Reveal>
            <AnimatedTitle id="stories-title" lines={content.stories.title} className="display-title display-title--stories" />
            <Reveal className="stories__closing" from="right"><p>{content.stories.closing}</p><span>03 / 10</span></Reveal>
          </div>
          <StoryStack stories={content.stories.items} ariaLabel={content.stories.regionLabel} />
        </section>

        <section id="arquivo" className="archive" data-cursor-theme="light" aria-labelledby="archive-title">
          <div className="archive__header">
            <Reveal from="left"><p className="eyebrow">{content.archive.eyebrow}</p><AnimatedTitle id="archive-title" lines={content.archive.title} className="display-title display-title--archive" /></Reveal>
            <Reveal className="archive__copy" from="right"><p>{content.archive.copy}</p><span>{content.labels.archiveCount}</span></Reveal>
          </div>
          <ContactSheet
            items={content.archive.items}
            labels={{
              open: content.archive.openLabel,
              close: content.archive.closeLabel,
              previous: content.archive.previousLabel,
              next: content.archive.nextLabel,
              navigation: content.archive.navigationLabel,
            }}
          />
        </section>

        <section className="film-break" data-cursor-theme="dark" aria-label={content.labels.filmStrip}>
          <p>{content.brand.name} · 2026 · {content.brand.descriptor}</p>
          <FilmStrip items={content.archive.items} />
        </section>

        <section id="destaques" className="featured" data-cursor-theme="dark" aria-labelledby="featured-title">
          <Reveal className="featured__heading" from="left">
            <p className="eyebrow eyebrow--light">{content.featured.eyebrow}</p>
            <AnimatedTitle id="featured-title" lines={content.featured.title} className="display-title display-title--featured" />
            <p>{content.featured.copy}</p>
          </Reveal>
          <Reveal className="featured__slider" from="right">
            <NearViewport className="chapter-lazy-fill" unmountWhenFar fallback={<div className="chapter-loading" aria-hidden="true" />}>
              <Suspense fallback={<div className="chapter-loading" aria-hidden="true" />}>
                <MorphSlider
                  items={content.featured.items}
                  transition="melt"
                  intensity={0.48}
                  aberration={0.2}
                  drift={0.3}
                  autoplay
                  autoplayDelay={4}
                  overlayColor="#12110f"
                  duration={1.05}
                  ease="power2.inOut"
                  scale={2.2}
                  loop
                  radius={4}
                  showCaptions
                  showControls
                  showIndicators
                />
              </Suspense>
            </NearViewport>
          </Reveal>
        </section>

        <section id="processo" className="process" data-cursor-theme="light" aria-labelledby="process-title">
          <div className="process__heading">
            <Reveal from="left"><p className="eyebrow">{content.process.eyebrow}</p><AnimatedTitle id="process-title" lines={content.process.title} className="display-title display-title--process" /></Reveal>
          </div>
          <div className="process__steps">
            <div className="process__line" aria-hidden="true"><span className="process__line-progress" /></div>
            {content.process.steps.map((step, index) => (
              <Reveal className="process__step" from={index % 2 ? 'right' : 'left'} key={step.number}>
                <span>{step.number}</span><div><h3>{step.title}</h3><p>{step.text}</p></div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="laboratorio" className="darkroom" data-cursor-theme="dark" aria-labelledby="darkroom-title">
          <Reveal className="darkroom__copy" from="right">
            <p className="eyebrow eyebrow--light">{content.darkroom.eyebrow}</p>
            <AnimatedTitle id="darkroom-title" lines={content.darkroom.title} className="display-title display-title--darkroom" />
            <p>{content.darkroom.copy}</p>
            <span>{content.darkroom.instruction}</span>
          </Reveal>
          <Reveal className="darkroom__reveal" from="left">
            <NearViewport className="chapter-lazy-fill" unmountWhenFar fallback={<img className="darkroom__fallback" src={portfolioImages.darkroom} alt={content.darkroom.imageAlt} loading="lazy" />}>
              <Suspense fallback={<img className="darkroom__fallback" src={portfolioImages.darkroom} alt={content.darkroom.imageAlt} />}>
                <HalftoneReveal
                  src={portfolioImages.darkroom}
                  inkColor="#151411"
                  paperColor="#f3efe7"
                  mode="mono"
                  dotDensity={68}
                  angle={42}
                  revealRadius={0.34}
                  dotSize={1}
                  shape="circle"
                  contrast={1.12}
                  invert={false}
                  edge={0.78}
                  follow={0.32}
                  idleReveal={0.08}
                  trigger="hover"
                  style={{}}
                />
              </Suspense>
            </NearViewport>
            <span className="darkroom__image-label">04 / {content.darkroom.imageAlt}</span>
          </Reveal>
        </section>

        <section id="sobre" className="about" data-cursor-theme="light" aria-labelledby="about-title">
          <div className="about__ambient" aria-hidden="true">
            <NearViewport className="chapter-lazy-fill" unmountWhenFar>
              <Suspense fallback={null}>
                <MetaBalls color="#8e9a84" cursorBallColor="#b86d52" cursorBallSize={1.5} ballCount={7} animationSize={28} enableMouseInteraction enableTransparency hoverSmoothness={0.12} clumpFactor={0.8} speed={0.12} />
              </Suspense>
            </NearViewport>
          </div>
          <Reveal className="about__portrait" from="left" data-cursor-theme="dark">
            <img src={portfolioImages.photographer} alt={content.about.portraitAlt} loading="lazy" />
            <span>{content.labels.behindLens}</span>
          </Reveal>
          <Reveal className="about__copy" from="right">
            <p className="eyebrow">{content.about.eyebrow}</p>
            <AnimatedTitle id="about-title" lines={content.about.title} className="display-title display-title--about" />
            {content.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <blockquote>“{content.about.quote}”</blockquote>
          </Reveal>
        </section>

        <section id="contato" className="contact" data-cursor-theme="dark" aria-labelledby="contact-title">
          <div className="contact__halo" aria-hidden="true" />
          <Reveal className="contact__content" from="left">
            <p className="eyebrow eyebrow--light">{content.contact.eyebrow}</p>
            <AnimatedTitle id="contact-title" lines={content.contact.title} className="display-title display-title--contact" />
            <p>{content.contact.copy}</p>
          </Reveal>
          <Reveal className="contact__card-wrap" from="right">
            <BorderGlow edgeSensitivity={30} glowColor="18 44 64" backgroundColor="#1a1815" borderRadius={24} glowRadius={40} glowIntensity={0.78} coneSpread={25} continuous colors={['#b86d52', '#8e9a84', '#fff9ef']} fillOpacity={0.18}>
              <div className="contact__card">
                <span>{content.labels.contactIndex}</span>
                <p>{content.contact.availability}</p>
                <div className="contact__actions">
                  <a
                    className="contact__primary-cta"
                    href={content.contact.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${content.contact.secondary}: ${content.contact.instagramHandle}`}
                    data-cursor-theme="light"
                    data-cursor-target
                  >
                    <i><AtSign size={19} aria-hidden="true" /></i>
                    <span><small>{content.contact.secondary}</small><strong>{content.contact.instagramHandle}</strong></span>
                    <b><ArrowUpRight size={18} aria-hidden="true" /></b>
                  </a>
                  <p className="contact__secondary-note"><Mail size={14} aria-hidden="true" />{content.contact.primary}</p>
                </div>
              </div>
            </BorderGlow>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer" data-cursor-theme="dark">
        <div><Aperture size={18} aria-hidden="true" /><strong>{content.brand.name}</strong></div>
        <p>{content.footer.note}</p>
        <a href="#inicio" data-cursor-target data-cursor-label={content.labels.cursorTop}>{content.footer.back} <span>↑</span></a>
      </footer>
    </div>
  )
}

export default App
