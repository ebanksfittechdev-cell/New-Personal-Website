// Hero 3D scene: a ringed gas giant with a glowing atmosphere, an orbiting moon,
// a distant small planet, a star field and drifting stardust.
// Everything it needs arrives via props: colors, pointer ref, active, reducedMotion.
import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, PerformanceMonitor, Sparkles, Stars } from '@react-three/drei'
import { AdditiveBlending, CanvasTexture, Color, DoubleSide, MathUtils, RingGeometry, SRGBColorSpace, Vector3 } from 'three'

// ---------- procedural textures ----------

// Horizontal cloud bands for a gas giant
function makeBandTexture(base, band, seed = 1) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  const a = new Color(base)
  const b = new Color(band)
  for (let y = 0; y < canvas.height; y++) {
    const t = y / canvas.height
    const n =
      Math.sin(t * 38 * seed + 0.4) * 0.45 + Math.sin(t * 91 + seed * 2.1) * 0.3 + Math.sin(t * 14 + seed) * 0.25
    const mix = MathUtils.clamp((n + 1) / 2, 0, 1)
    const shade = 0.72 + 0.28 * Math.sin(t * Math.PI)
    const col = a.clone().lerp(b, mix * 0.7).multiplyScalar(shade)
    ctx.fillStyle = `#${col.getHexString()}`
    ctx.fillRect(0, y, canvas.width, 1)
  }
  // soft storms
  for (let i = 0; i < 6; i++) {
    const x = ((i * 173 * seed) % canvas.width) + 40
    const y = canvas.height * (0.3 + ((i * 0.13 * seed) % 0.45))
    const grad = ctx.createRadialGradient(x, y, 0, x, y, 40 + i * 6)
    grad.addColorStop(0, `rgba(255,255,255,${0.18 - i * 0.02})`)
    grad.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.ellipse(x, y, 70 + i * 8, 18 + i * 2, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

// Radial strip with gaps for the planet's ring
function makeRingTexture(color) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 4
  const ctx = canvas.getContext('2d')
  const c = new Color(color)
  for (let x = 0; x < canvas.width; x++) {
    const t = x / canvas.width
    const bands = 0.55 + 0.45 * Math.sin(t * 60) * Math.sin(t * 13 + 1)
    const gap = t > 0.42 && t < 0.47 ? 0.05 : 1 // Cassini-style gap
    const edge = Math.sin(t * Math.PI) // fade inner and outer edges
    const alpha = MathUtils.clamp(bands * gap * edge, 0, 1) * 0.85
    ctx.fillStyle = `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${alpha})`
    ctx.fillRect(x, 0, 1, canvas.height)
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

// RingGeometry with UVs mapped radially (u = inner → outer) so the strip texture wraps around
function makeRingGeometry(inner, outer) {
  const geometry = new RingGeometry(inner, outer, 128, 1)
  const pos = geometry.attributes.position
  const uv = geometry.attributes.uv
  const v = new Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    uv.setXY(i, (v.length() - inner) / (outer - inner), 0.5)
  }
  return geometry
}

// ---------- shaders ----------

const atmosphereVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`

const atmosphereFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vView), 0.0), 3.4);
    gl_FragColor = vec4(uColor, fresnel * uIntensity);
  }
`

function Atmosphere({ color, scale, intensity = 0.9 }) {
  const uniforms = useMemo(() => ({ uColor: { value: new Color(color) }, uIntensity: { value: intensity } }), [color, intensity])
  return (
    <mesh scale={scale}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        vertexShader={atmosphereVertex}
        fragmentShader={atmosphereFragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </mesh>
  )
}

// ---------- bodies ----------

function GasGiant({ colors, reducedMotion }) {
  const planet = useRef()
  const texture = useMemo(() => makeBandTexture(colors.planet, colors.planetBand, 1), [colors.planet, colors.planetBand])
  const ringTexture = useMemo(() => makeRingTexture(colors.ring), [colors.ring])
  const ringGeometry = useMemo(() => makeRingGeometry(1.45, 2.5), [])

  useFrame((_, delta) => {
    if (planet.current && !reducedMotion) planet.current.rotation.y += delta * 0.06
  })

  return (
    <group rotation={[0.35, 0, -0.32]}>
      <mesh ref={planet}>
        <sphereGeometry args={[1, 96, 96]} />
        <meshStandardMaterial map={texture} roughness={0.85} metalness={0.05} />
      </mesh>
      <Atmosphere color={colors.atmosphere} scale={1.06} />
      <mesh geometry={ringGeometry} rotation={[-Math.PI / 2 + 0.12, 0, 0]}>
        <meshStandardMaterial
          map={ringTexture}
          transparent
          side={DoubleSide}
          depthWrite={false}
          roughness={0.6}
          emissive={colors.ring}
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  )
}

function Moon({ colors, reducedMotion, radius = 2.9, speed = 0.22, size = 0.2, tilt = 0.35 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    const t = reducedMotion ? 1.2 : state.clock.elapsedTime * speed + 1.2
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * tilt, Math.sin(t) * radius * 0.6)
    ref.current.rotation.y = t * 0.5
  })
  return (
    <mesh ref={ref} scale={size}>
      <icosahedronGeometry args={[1, 3]} />
      <meshStandardMaterial color={colors.moon} roughness={1} flatShading />
    </mesh>
  )
}

function SmallPlanet({ colors, reducedMotion, position, size }) {
  const ref = useRef()
  const texture = useMemo(
    () => makeBandTexture(colors.smallPlanet, colors.smallPlanetBand, 2.3),
    [colors.smallPlanet, colors.smallPlanetBand],
  )
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y += delta * 0.1
  })
  return (
    <Float speed={reducedMotion ? 0 : 1.2} floatIntensity={0.6} rotationIntensity={0.2}>
      <group position={position} scale={size}>
        <mesh ref={ref} rotation={[0.4, 0, 0.2]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial map={texture} roughness={0.8} />
        </mesh>
        <Atmosphere color={colors.smallPlanet} scale={1.1} intensity={1.1} />
      </group>
    </Float>
  )
}

// ---------- composition ----------

function System({ colors, pointer, reducedMotion }) {
  const group = useRef()
  const { viewport } = useThree()
  const wide = viewport.width > 7

  // keep the planet clear of the headline on wide screens, tuck it top-right on narrow ones
  const planetPosition = wide ? [viewport.width * 0.3, viewport.height * 0.12, -1.5] : [viewport.width * 0.34, viewport.height * 0.3, -2.5]
  const planetScale = wide ? 1.25 : 0.95
  const smallPosition = wide ? [-viewport.width * 0.36, -viewport.height * 0.22, -0.5] : [-viewport.width * 0.4, -viewport.height * 0.5, -1.5]

  useFrame((_, delta) => {
    if (!group.current) return
    const p = pointer.current
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, p.x * 0.08, 2, delta)
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -p.y * 0.05, 2, delta)
    group.current.position.x = MathUtils.damp(group.current.position.x, p.x * 0.2, 2, delta)
    group.current.position.y = MathUtils.damp(group.current.position.y, p.y * 0.12, 2, delta)
  })

  return (
    <group ref={group}>
      <group position={planetPosition} scale={planetScale}>
        <Float speed={reducedMotion ? 0 : 0.8} floatIntensity={0.35} rotationIntensity={0.08}>
          <GasGiant colors={colors} reducedMotion={reducedMotion} />
        </Float>
        <Moon colors={colors} reducedMotion={reducedMotion} />
      </group>
      <SmallPlanet colors={colors} reducedMotion={reducedMotion} position={smallPosition} size={wide ? 0.42 : 0.3} />
    </group>
  )
}

// quality: 'high' | 'low' (from useDeviceTier). Resolution also drops automatically if FPS sags.
export default function CelestialScene({ colors, pointer, quality = 'high', active = true, reducedMotion = false }) {
  const low = quality === 'low'
  const maxDpr = low ? 1 : 1.5
  const [dpr, setDpr] = useState(maxDpr)

  return (
    <Canvas
      className="scene-canvas"
      dpr={dpr}
      camera={{ position: [0, 0, 8], fov: 45 }}
      gl={{ antialias: !low, alpha: true, powerPreference: low ? 'low-power' : 'high-performance' }}
      frameloop={active && !reducedMotion ? 'always' : 'demand'}
      style={{ position: 'absolute', inset: 0 }}
    >
      <PerformanceMonitor
        onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
        flipflops={3}
        onFallback={() => setDpr(0.75)}
      />

      {/* the "sun": strong key light from the upper left gives the planets a crescent terminator */}
      <ambientLight intensity={0.08} />
      <directionalLight position={[-6, 3, 4]} intensity={2.6} color="#fff4e6" />
      <directionalLight position={[5, -2, -3]} intensity={0.5} color={colors.atmosphere} />

      <Stars radius={60} depth={50} count={low ? 1200 : 3000} factor={3.2} saturation={0} fade speed={reducedMotion ? 0 : 0.6} />
      <Sparkles
        count={low ? 30 : 70}
        scale={[14, 8, 6]}
        size={2.2}
        speed={reducedMotion ? 0 : 0.25}
        opacity={0.55}
        color={colors.stardust}
      />

      <System colors={colors} pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  )
}
