import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import cameraPreviewUrl from '@/assets/models/camera/preview.jpg?url'

const cameraReloadKey = 'luz-que-fica:camera-module-reload'

const CameraScene = lazy(async () => {
  try {
    const module = await import('@/components/three/CameraScene')
    sessionStorage.removeItem(cameraReloadKey)
    return module
  } catch (error) {
    const isStaleModule = error instanceof TypeError && /dynamically imported module|failed to fetch/i.test(error.message)
    if (isStaleModule && !sessionStorage.getItem(cameraReloadKey)) {
      sessionStorage.setItem(cameraReloadKey, '1')
      window.location.reload()
      return new Promise<never>(() => undefined)
    }
    throw error
  }
})
const preview = cameraPreviewUrl

type Props = {
  loadingLabel: string
  failureLabel: string
  retryLabel: string
  ariaLabel: string
}

type ErrorBoundaryProps = {
  children: ReactNode
  fallback: ReactNode
}

class CameraErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

export default function LazyCameraScene({ loadingLabel, failureLabel, retryLabel, ariaLabel }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [nearby, setNearby] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearby(true)
        observer.disconnect()
      }
    }, { rootMargin: '60% 0px' })
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  const fallback = (
    <div className="camera-scene camera-scene--fallback" role="img" aria-label={ariaLabel}>
      <img className="camera-scene-preview" src={preview} alt="" aria-hidden="true" />
      <p className="camera-scene-status">{loadingLabel}</p>
    </div>
  )

  const errorFallback = (
    <div className="camera-scene camera-scene--fallback has-failed" role="img" aria-label={ariaLabel}>
      <img className="camera-scene-preview" src={preview} alt="" aria-hidden="true" />
      <div className="camera-scene-error">
        <p>{failureLabel}</p>
        <button type="button" className="camera-scene-retry" data-cursor-target onClick={() => window.location.reload()}>
          {retryLabel}
        </button>
      </div>
    </div>
  )

  return (
    <div ref={rootRef} className="camera-lazy-host">
      {nearby ? (
        <CameraErrorBoundary fallback={errorFallback}>
          <Suspense fallback={fallback}>
            <CameraScene loadingLabel={loadingLabel} ariaLabel={ariaLabel} />
          </Suspense>
        </CameraErrorBoundary>
      ) : fallback}
    </div>
  )
}
