import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import cameraModelUrl from '@/assets/models/camera/camera.glb?url'
import cameraPreviewUrl from '@/assets/models/camera/preview.jpg?url'
import bodyColorUrl from '@/assets/models/camera/body-base-color.jpg?url'
import bodyMetallicUrl from '@/assets/models/camera/body-metallic.png?url'
import lensColorUrl from '@/assets/models/camera/lens-base-color.png?url'
import lensMetallicUrl from '@/assets/models/camera/lens-metallic.png?url'
import lensRoughnessUrl from '@/assets/models/camera/lens-roughness.png?url'
import './CameraScene.css'

gsap.registerPlugin(ScrollTrigger)

const cameraAssets = {
  model: cameraModelUrl,
  preview: cameraPreviewUrl,
  bodyColor: bodyColorUrl,
  bodyMetallic: bodyMetallicUrl,
  lensColor: lensColorUrl,
  lensMetallic: lensMetallicUrl,
  lensRoughness: lensRoughnessUrl,
}

type Props = { loadingLabel?: string; ariaLabel?: string }

export default function CameraScene({ loadingLabel = 'Preparing the camera…', ariaLabel = 'Interactive three-dimensional camera model' }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [isReady, setIsReady] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0.1, 6.2)

    scene.add(new THREE.HemisphereLight(0xfffaf2, 0x18140f, 2.15))
    const keyLight = new THREE.DirectionalLight(0xffe3ca, 5)
    keyLight.position.set(4, 5, 6)
    scene.add(keyLight)
    const rimLight = new THREE.DirectionalLight(0x9aa78e, 3.25)
    rimLight.position.set(-5, 1, -4)
    scene.add(rimLight)
    const warmLight = new THREE.PointLight(0xbd7258, 7, 7, 2)
    warmLight.position.set(1.5, -0.6, 2.2)
    scene.add(warmLight)

    const textureLoader = new THREE.TextureLoader()
    const loadTexture = (url: string, color = false) => {
      const texture = textureLoader.load(url)
      texture.flipY = true
      if (color) texture.colorSpace = THREE.SRGBColorSpace
      return texture
    }

    const bodyMaterial = new THREE.MeshStandardMaterial({
      map: loadTexture(cameraAssets.bodyColor, true),
      metalnessMap: loadTexture(cameraAssets.bodyMetallic),
      metalness: 0.78,
      roughness: 0.4,
    })
    const lensMaterial = new THREE.MeshPhysicalMaterial({
      map: loadTexture(cameraAssets.lensColor, true),
      metalnessMap: loadTexture(cameraAssets.lensMetallic),
      roughnessMap: loadTexture(cameraAssets.lensRoughness),
      transmission: 0.18,
      thickness: 0.25,
      metalness: 0.5,
      roughness: 0.18,
      color: 0x34434a,
    })

    const rig = new THREE.Group()
    scene.add(rig)
    const dustGeometry = new THREE.BufferGeometry()
    const dustPositions = new Float32Array(54 * 3)
    for (let index = 0; index < dustPositions.length; index += 3) {
      dustPositions[index] = (Math.random() - 0.5) * 7
      dustPositions[index + 1] = (Math.random() - 0.5) * 4
      dustPositions[index + 2] = (Math.random() - 0.5) * 3
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3))
    const dustMaterial = new THREE.PointsMaterial({ color: 0xffe1c6, size: 0.015, transparent: true, opacity: 0.42 })
    const dust = new THREE.Points(dustGeometry, dustMaterial)
    scene.add(dust)

    let model: THREE.Group | null = null
    let frame = 0
    let visible = true
    let pointerX = 0
    let pointerY = 0
    let dragging = false
    let previousPointerX = 0
    let previousPointerY = 0
    let dragRotationX = 0
    let dragRotationY = 0

    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(
      cameraAssets.model,
      (gltf) => {
        const object = gltf.scene
        model = object
        object.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return
          const materialName = Array.isArray(child.material) ? child.material[0]?.name : child.material?.name
          child.material = materialName?.toLowerCase().includes('lens') ? lensMaterial : bodyMaterial
        })
        const box = new THREE.Box3().setFromObject(object)
        const center = box.getCenter(new THREE.Vector3())
        const size = box.getSize(new THREE.Vector3())
        object.position.sub(center)
        rig.scale.setScalar(2.02 / Math.max(size.x, size.y, size.z))
        rig.rotation.set(-0.12, -0.72, -0.08)
        rig.position.set(0.45, -0.06, 0)
        rig.add(object)
        setIsReady(true)

        if (!reduceMotion) {
          const chapter = host.closest('.camera-chapter') ?? host
          gsap.timeline({ scrollTrigger: { trigger: chapter, start: 'top bottom', end: 'bottom top', scrub: 1.25, invalidateOnRefresh: true } })
            .fromTo(rig.rotation, { y: -1.18, x: -0.25, z: -0.12 }, { y: 0.72, x: 0.09, z: 0.06, ease: 'none' }, 0)
            .fromTo(rig.position, { x: 1.25, y: -0.42, z: -0.45 }, { x: -0.72, y: 0.34, z: 0.28, ease: 'none' }, 0)
            .fromTo(camera.position, { z: 6.55 }, { z: 5.75, ease: 'sine.inOut' }, 0)
            .fromTo(warmLight, { intensity: 2.5 }, { intensity: 10, ease: 'sine.inOut' }, 0)
        }
      },
      undefined,
      () => { setIsReady(false); setHasFailed(true) },
    )

    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      renderer.setSize(width, height, false)
      camera.aspect = width / Math.max(height, 1)
      camera.updateProjectionMatrix()
    }
    const onPointerMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect()
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.82
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.46
      if (dragging) {
        dragRotationY += (event.clientX - previousPointerX) * 0.008
        dragRotationX += (event.clientY - previousPointerY) * 0.006
        previousPointerX = event.clientX
        previousPointerY = event.clientY
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      dragging = true
      previousPointerX = event.clientX
      previousPointerY = event.clientY
      host.setPointerCapture?.(event.pointerId)
      host.classList.add('is-dragging')
    }
    const onPointerUp = (event: PointerEvent) => {
      dragging = false
      host.releasePointerCapture?.(event.pointerId)
      host.classList.remove('is-dragging')
    }

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { rootMargin: '20%' })
    observer.observe(host)
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerdown', onPointerDown)
    host.addEventListener('pointerup', onPointerUp)
    host.addEventListener('pointercancel', onPointerUp)
    resize()

    const render = () => {
      frame = requestAnimationFrame(render)
      if (!visible) return
      if (model && !reduceMotion) {
        const time = performance.now() * 0.001
        model.rotation.y += (pointerX + dragRotationY - model.rotation.y) * 0.04
        model.rotation.x += (-pointerY + dragRotationX - model.rotation.x) * 0.04
        model.rotation.z += (Math.sin(time * 0.72) * 0.018 - model.rotation.z) * 0.025
        dust.rotation.y = time * 0.025
        dust.position.y = Math.sin(time * 0.4) * 0.06
      }
      renderer.render(scene, camera)
    }
    render()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      resizeObserver.disconnect()
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerdown', onPointerDown)
      host.removeEventListener('pointerup', onPointerUp)
      host.removeEventListener('pointercancel', onPointerUp)
      ScrollTrigger.getAll().forEach((trigger) => { if (trigger.trigger === host || trigger.trigger === host.closest('.camera-chapter')) trigger.kill() })
      bodyMaterial.map?.dispose()
      bodyMaterial.metalnessMap?.dispose()
      lensMaterial.map?.dispose()
      lensMaterial.metalnessMap?.dispose()
      lensMaterial.roughnessMap?.dispose()
      bodyMaterial.dispose()
      lensMaterial.dispose()
      dustGeometry.dispose()
      dustMaterial.dispose()
      scene.traverse((child) => { if (child instanceof THREE.Mesh) child.geometry.dispose() })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div ref={hostRef} className={`camera-scene ${isReady ? 'is-ready' : ''} ${hasFailed ? 'has-failed' : ''}`} role="img" aria-label={ariaLabel} data-cursor-target data-cursor-label="3D">
      <img className="camera-scene-preview" src={cameraAssets.preview} alt="" aria-hidden="true" />
      <p className="camera-scene-status" aria-live="polite">{isReady || hasFailed ? '' : loadingLabel}</p>
      <span className="camera-scene-reticle" aria-hidden="true" />
      <span className="camera-scene-axis camera-scene-axis--x" aria-hidden="true" />
      <span className="camera-scene-axis camera-scene-axis--y" aria-hidden="true" />
    </div>
  )
}
