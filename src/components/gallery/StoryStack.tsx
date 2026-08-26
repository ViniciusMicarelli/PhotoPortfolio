import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Story } from '@/content/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type Props = { stories: Story[]; ariaLabel: string }

export default function StoryStack({ stories, ariaLabel }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || reduced) return
    const cards = gsap.utils.toArray<HTMLElement>('.story-stack__item', root)
    const media = gsap.matchMedia()
    const context = gsap.context(() => {
      media.add('(min-width: 761px)', () => {
        cards.forEach((card, index) => {
          const surface = card.querySelector<HTMLElement>('.story-stack__surface')
          const image = card.querySelector<HTMLElement>('.story-stack__image img')
          const next = cards[index + 1]
          if (!surface || !image) return

          gsap.fromTo(surface,
            { x: index % 2 ? 86 : -86, opacity: 0, rotateZ: index % 2 ? 1 : -1 },
            { x: 0, opacity: 1, rotateZ: 0, ease: 'none', scrollTrigger: {
              trigger: card, start: 'top 92%', end: 'top 55%', scrub: .65, invalidateOnRefresh: true,
            } },
          )
          gsap.fromTo(image, { scale: 1.09 }, { scale: 1, ease: 'none', scrollTrigger: {
            trigger: card, start: 'top bottom', end: 'bottom top', scrub: true,
          } })
          if (next) {
            gsap.to(surface, { scale: .955, filter: 'brightness(.7) saturate(.74)', ease: 'none', scrollTrigger: {
              trigger: next, start: 'top 88%', end: 'top 16%', scrub: true, invalidateOnRefresh: true,
            } })
          }
        })
      })

      media.add('(max-width: 760px)', () => {
        cards.forEach((card, index) => {
          const surface = card.querySelector<HTMLElement>('.story-stack__surface')
          const image = card.querySelector<HTMLElement>('.story-stack__image img')
          if (!surface || !image) return
          gsap.fromTo(surface,
            { y: 58, opacity: 0, scale: .965, rotateZ: index % 2 ? .5 : -.5 },
            { y: 0, opacity: 1, scale: 1, rotateZ: 0, duration: .9, ease: 'power4.out', scrollTrigger: {
              trigger: card, start: 'top 88%', once: true,
            } },
          )
          gsap.fromTo(image, { scale: 1.1, yPercent: -3 }, { scale: 1.025, yPercent: 3, ease: 'none', scrollTrigger: {
            trigger: card, start: 'top bottom', end: 'bottom top', scrub: .65,
          } })
        })
      })
    }, root)
    return () => {
      media.revert()
      context.revert()
    }
  }, [reduced, stories])

  return (
    <div ref={rootRef} className="story-stack" aria-label={ariaLabel}>
      {stories.map((story, index) => (
        <article
          className="story-stack__item"
          key={story.index}
          style={{ '--stack-index': index } as CSSProperties}
        >
          <div className="story-stack__surface" data-cursor-theme="dark" data-cursor-target data-cursor-label={story.category}>
            <div className="story-stack__image">
              <img src={story.image} alt="" loading="lazy" style={{ objectPosition: story.position }} />
            </div>
            <div className="story-stack__veil" aria-hidden="true" />
            <div className="story-stack__content">
              <p>{story.index} / {story.category}</p>
              <h3>{story.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h3>
              <div className="story-stack__narrative">
                <strong>{story.lead}</strong>
                <span>{story.description}</span>
              </div>
              <div className="story-stack__moments">
                <p>{story.momentsLabel}</p>
                <ol>
                  {story.moments.map((moment, momentIndex) => (
                    <li key={moment}><i>{String(momentIndex + 1).padStart(2, '0')}</i><span>{moment}</span></li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="story-stack__count">{story.count}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
