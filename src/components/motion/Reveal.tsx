import { useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  from?: 'left' | 'right' | 'up'
  delay?: number
}

export default function Reveal({ children, from = 'up', delay = 0, className = '', ...props }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || reduced) return
    const x = from === 'left' ? -88 : from === 'right' ? 88 : 0
    const y = from === 'up' ? 42 : 0
    const context = gsap.context(() => {
      gsap.fromTo(root, { opacity: 0, x, y, filter: 'blur(10px)' }, {
        opacity: 1, x: 0, y: 0, filter: 'blur(0px)', duration: 1.05, delay,
        ease: 'power4.out', scrollTrigger: { trigger: root, start: 'top 88%', once: true },
      })
    }, root)
    return () => context.revert()
  }, [delay, from, reduced])

  return <div ref={rootRef} className={`reveal ${className}`.trim()} {...props}>{children}</div>
}
