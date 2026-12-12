// Skills 3D scene: skill logos on frosted glass discs arranged on a slowly turning sphere.
// Props: skills ([{ id, logo, color }]), colors, pointer ref, active, reducedMotion.
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Billboard, Environment, Lightformer, useTexture } from '@react-three/drei'
import { MathUtils, SRGBColorSpace, Vector3 } from 'three'

// Evenly spread points on a sphere
function fibonacciSphere(count, radius) {
  const points = []
  const offset = 2 / count
  const increment = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = i * offset - 1 + offset / 2
    const r = Math.sqrt(1 - y * y)
    const phi = i * increment
    points.push(new Vector3(Math.cos(phi) * r * radius, y * radius, Math.sin(phi) * r * radius))
  }
  return points
}

function LogoDisc({ position, texture, color, discColor }) {
  return (
    <Billboard position={position}>
      <mesh>
        <circleGeometry args={[0.42, 48]} />
        <meshPhysicalMaterial
          color={discColor}
          transparent
          opacity={0.22}
          roughness={0.25}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.2}
          emissive={color}
          emissiveIntensity={0.08}
          depthWrite={false}
        />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <ringGeometry args={[0.41, 0.43, 64]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} toneMapped={false} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[0.4, 0.4]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} depthWrite={false} />
      </mesh>
    </Billboard>
  )
}

function Cloud({ skills, colors, pointer, reducedMotion }) {
  const group = useRef()
  const textures = useTexture(skills.map((s) => s.logo))
  textures.forEach((t) => {
    t.colorSpace = SRGBColorSpace
    t.anisotropy = 4
  })
  const points = useMemo(() => fibonacciSphere(skills.length, 1.9), [skills.length])

  useFrame((state, delta) => {
    if (!group.current) return
    if (!reducedMotion) group.current.rotation.y += delta * 0.12
    const p = pointer.current
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, -p.y * 0.4, 2, delta)
    group.current.rotation.z = MathUtils.damp(group.current.rotation.z, p.x * 0.15, 2, delta)
  })

  return (
    <group ref={group}>
      {skills.map((s, i) => (
        <LogoDisc key={s.id} position={points[i]} texture={textures[i]} color={s.color} discColor={colors.disc} />
      ))}
      {/* faint core */}
      <mesh scale={0.9}>
        <icosahedronGeometry args={[1, 3]} />
        <meshBasicMaterial color={colors.orb} wireframe transparent opacity={0.12} />
      </mesh>
    </group>
  )
}

// quality: 'high' | 'low' (from useDeviceTier)
export default function SkillOrbit({ skills, colors, pointer, quality = 'high', active = true, reducedMotion = false }) {
  const low = quality === 'low'
  return (
    <Canvas
      className="scene-canvas"
      dpr={low ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 7.2], fov: 42 }}
      gl={{ antialias: !low, alpha: true, powerPreference: low ? 'low-power' : 'default' }}
      frameloop={active && !reducedMotion ? 'always' : 'demand'}
      style={{ position: 'absolute', inset: 0 }}
    >
      <fog attach="fog" args={[colors.fog, 6, 10.5]} />
      <ambientLight intensity={0.8} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={2} position={[0, 3, 4]} scale={[8, 3, 1]} />
        <Lightformer intensity={1.5} color={colors.glow} position={[-4, 0, 2]} scale={[2, 5, 1]} />
      </Environment>
      <Cloud skills={skills} colors={colors} pointer={pointer} reducedMotion={reducedMotion} />
    </Canvas>
  )
}
