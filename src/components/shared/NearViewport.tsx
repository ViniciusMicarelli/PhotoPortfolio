import { useEffect, useRef, useState, type ReactNode } from 'react'

type Props = { children: ReactNode; fallback?: ReactNode; rootMargin?: string; className?: string; unmountWhenFar?: boolean }

export default function NearViewport({ children, fallback = null, rootMargin = '45% 0px', className = '', unmountWhenFar = false }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [nearby, setNearby] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) => {
      if (unmountWhenFar) {
        setNearby(entry.isIntersecting)
      } else if (entry.isIntersecting) {
        setNearby(true)
        observer.disconnect()
      }
    }, { rootMargin })
    observer.observe(root)
    return () => observer.disconnect()
  }, [rootMargin, unmountWhenFar])

  return <div ref={rootRef} className={className}>{nearby ? children : fallback}</div>
}
