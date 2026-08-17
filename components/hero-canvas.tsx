'use client'

import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      // distribute in a soft spherical shell
      const r = 4 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.04
    ref.current.rotation.x += delta * 0.01
    // gentle parallax toward pointer
    const { x, y } = state.pointer
    ref.current.rotation.y += (x * 0.15 - ref.current.rotation.y * 0) * 0
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      x * 0.6,
      0.03,
    )
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      y * 0.4,
      0.03,
    )
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#8b7ff0"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Wireframe() {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!ref.current) return
    ref.current.rotation.x += delta * 0.08
    ref.current.rotation.y += delta * 0.1
    const t = state.clock.elapsedTime
    ref.current.position.y = Math.sin(t * 0.6) * 0.25
  })

  return (
    <mesh ref={ref} scale={2.1}>
      <icosahedronGeometry args={[1, 1]} />
      <meshBasicMaterial color="#6d5ce0" wireframe transparent opacity={0.35} />
    </mesh>
  )
}

function Rig() {
  const { camera } = useThree()
  useFrame((state) => {
    // subtle camera drift for depth
    camera.position.x = THREE.MathUtils.lerp(
      camera.position.x,
      state.pointer.x * 0.5,
      0.02,
    )
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      state.pointer.y * 0.3,
      0.02,
    )
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function HeroCanvas({ count = 900 }: { count?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      style={{ pointerEvents: 'none' }}
    >
      <Particles count={count} />
      <Wireframe />
      <Rig />
    </Canvas>
  )
}
