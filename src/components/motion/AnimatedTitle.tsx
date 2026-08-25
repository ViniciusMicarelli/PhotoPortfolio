import { useLayoutEffect, useRef, type ElementType } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type Props = {
  lines: string[]
  as?: ElementType
  className?: string
  id?: string
  immediate?: boolean
}

export default function AnimatedTitle({ lines, as: Tag = 'h2', className = '', id, immediate = false }: Props) {
  const rootRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const label = lines.join(' ')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const words = root.querySelectorAll('[data-animated-word]')

    if (reduced) {
      gsap.set(words, { opacity: 1, yPercent: 0, rotateX: 0 })
      return
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0, yPercent: 115, rotateX: -38 },
        {
          opacity: 1,
          yPercent: 0,
          rotateX: 0,
          duration: immediate ? 1.05 : 1.15,
          stagger: 0.055,
          delay: immediate ? 0.68 : 0,
          ease: 'power4.out',
          scrollTrigger: immediate ? undefined : { trigger: root, start: 'top 84%', once: true },
        },
      )
    }, root)

    return () => context.revert()
  }, [immediate, reduced])

  return (
    <Tag ref={rootRef} id={id} className={`animated-title ${className}`.trim()} aria-label={label}>
      {lines.map((line, lineIndex) => (
        <span className="animated-title__line" aria-hidden="true" key={`${line}-${lineIndex}`}>
          <span className="animated-title__line-inner">
            {line.split(' ').map((word, wordIndex) => (
              <span className="animated-title__word" data-animated-word key={`${word}-${wordIndex}`}>
                {word}
              </span>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  )
}
