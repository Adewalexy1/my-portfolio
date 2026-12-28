import { useEffect, useRef } from 'react'
import * as THREE from 'three'

type Variant = 'orb' | 'knot'

const GOLD = new THREE.Color('#f0b85a')
const CREAM = new THREE.Color('#fff0d2')
const BLUE = new THREE.Color('#6e8bff')

function buildOrbGeometry() {
  const shell = 3800
  const halo = 1100
  const count = shell + halo
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const c = new THREE.Color()
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    let x: number
    let y: number
    let z: number
    if (i < shell) {
      // Fibonacci sphere shell, slightly uneven so it feels organic.
      const t = i / shell
      y = 1 - t * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = golden * i
      const radius = 2.15 + (Math.random() - 0.5) * 0.28
      x = Math.cos(theta) * r * radius
      z = Math.sin(theta) * r * radius
      y *= radius
      c.copy(GOLD).lerp(CREAM, Math.random() * 0.65)
      if (Math.random() < 0.16) c.copy(BLUE).lerp(CREAM, Math.random() * 0.35)
      scales[i] = 0.35 + Math.random() * 0.75
    } else {
      // Drifting halo of dust around the orb.
      const u = Math.random() * 2 - 1
      const phi = Math.random() * Math.PI * 2
      const s = Math.sqrt(Math.max(0, 1 - u * u))
      const radius = 2.5 + Math.pow(Math.random(), 0.7) * 2.6
      x = Math.cos(phi) * s * radius
      y = u * radius
      z = Math.sin(phi) * s * radius
      if (Math.random() < 0.45) c.copy(BLUE).lerp(CREAM, Math.random() * 0.4)
      else c.copy(GOLD).lerp(CREAM, Math.random() * 0.5)
      scales[i] = 0.2 + Math.random() * 0.55
    }
    positions[i * 3] = x
    positions[i * 3 + 1] = y
    positions[i * 3 + 2] = z
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
  return geometry
}

function buildKnotGeometry() {
  const base = new THREE.TorusKnotGeometry(1.45, 0.38, 300, 16, 2, 3)
  const src = base.getAttribute('position') as THREE.BufferAttribute
  const count = src.count
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const scales = new Float32Array(count)
  const c = new THREE.Color()
  for (let i = 0; i < count; i++) {
    positions[i * 3] = src.getX(i)
    positions[i * 3 + 1] = src.getY(i)
    positions[i * 3 + 2] = src.getZ(i)
    c.copy(GOLD).lerp(CREAM, Math.random() * 0.7)
    if (Math.random() < 0.12) c.copy(BLUE).lerp(CREAM, Math.random() * 0.3)
    colors[i * 3] = c.r
    colors[i * 3 + 1] = c.g
    colors[i * 3 + 2] = c.b
    scales[i] = 0.5 + Math.random() * 0.9
  }
  base.dispose()
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))
  geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
  return geometry
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uAmp;
  uniform float uScroll;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;
  void main() {
    vec3 p = position;
    vec3 dir = normalize(p + 0.0001);
    float wave = sin(p.x * 1.7 + uTime * 0.65) * cos(p.y * 1.5 - uTime * 0.5) + sin(p.z * 2.1 + uTime * 0.42) * 0.6;
    p += dir * wave * uAmp;
    p.xy += dir.xy * uScroll * 0.9;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aScale * uPixelRatio * (1.0 / max(0.1, -mv.z));
    vColor = aColor;
  }
`

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.04, d);
    gl_FragColor = vec4(vColor * (0.55 + 0.75 * a), a * uOpacity);
  }
`

/**
 * Particle scene drawn with Three.js. The orb sits behind the hero; the knot
 * sits behind the contact section. It reacts to the pointer and to scroll, and
 * renders a single still frame when the user prefers reduced motion.
 */
export function Scene3D({
  variant = 'orb',
  className,
  opacity = 1,
}: {
  variant?: Variant
  className?: string
  opacity?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return
    }

    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80)
    camera.position.z = variant === 'orb' ? 7.6 : 6.4

    const geometry = variant === 'orb' ? buildOrbGeometry() : buildKnotGeometry()
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: variant === 'orb' ? 64 : 44 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uAmp: { value: variant === 'orb' ? 0.22 : 0.06 },
        uScroll: { value: 0 },
        uOpacity: { value: opacity },
      },
      vertexShader,
      fragmentShader,
    })

    const points = new THREE.Points(geometry, material)
    const group = new THREE.Group()
    group.add(points)
    if (variant === 'knot') {
      group.position.x = 1.6
      group.rotation.x = 0.4
    }
    scene.add(group)

    const resize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    let visible = true
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(canvas)

    let raf = 0
    let start = 0

    const draw = (elapsed: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.045
      pointer.y += (pointer.ty - pointer.y) * 0.045
      material.uniforms.uTime.value = elapsed

      if (variant === 'orb') {
        const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight))
        material.uniforms.uScroll.value = scroll
        group.rotation.y = elapsed * 0.06 + pointer.x * 0.55
        group.rotation.x = -0.12 + pointer.y * 0.35
        group.rotation.z = scroll * 0.6
        group.position.y = scroll * 0.6
      } else {
        group.rotation.y = elapsed * 0.22 + pointer.x * 0.5
        group.rotation.x = 0.4 + elapsed * 0.08 + pointer.y * 0.3
      }
      renderer.render(scene, camera)
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (!start) start = now
      if (!visible) return
      draw((now - start) / 1000)
    }

    if (reduce) {
      draw(0)
    } else {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointer)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [variant, opacity])

  return <canvas ref={canvasRef} aria-hidden className={className} />
}
