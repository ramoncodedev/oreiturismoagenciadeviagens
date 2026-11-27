import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import land from '../land.json'

const R = 2
const SP = { lat: -23.55, lng: -46.63 } // São Paulo — origem
const toRad = (d) => (d * Math.PI) / 180

export function latLngToVec(lat, lng, r = R) {
  const la = toRad(lat), ln = toRad(lng)
  return new THREE.Vector3(
    r * Math.cos(la) * Math.sin(ln),
    r * Math.sin(la),
    r * Math.cos(la) * Math.cos(ln)
  )
}

function LandDots() {
  const geo = useMemo(() => {
    const pos = new Float32Array((land.length / 2) * 3)
    for (let i = 0; i < land.length; i += 2) {
      const v = latLngToVec(land[i], land[i + 1], R + 0.005)
      pos.set([v.x, v.y, v.z], (i / 2) * 3)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return g
  }, [])
  return (
    <points geometry={geo}>
      <pointsMaterial color="#7cc9ee" size={0.028} sizeAttenuation transparent opacity={0.85} />
    </points>
  )
}

function Arc({ to, active }) {
  const ref = useRef()
  const points = useMemo(() => {
    const a = latLngToVec(SP.lat, SP.lng)
    const b = latLngToVec(to.lat, to.lng)
    const dist = a.distanceTo(b)
    const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R + dist * 0.38)
    return new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(60)
  }, [to])
  useFrame((_, dt) => {
    if (ref.current?.material) ref.current.material.dashOffset -= dt * (active ? 1.2 : 0.4)
  })
  return (
    <Line
      ref={ref}
      points={points}
      color={active ? '#8fdcf5' : '#3fa9e0'}
      lineWidth={active ? 2.6 : 1.1}
      dashed
      dashSize={active ? 0.25 : 0.12}
      gapSize={active ? 0.08 : 0.12}
      transparent
      opacity={active ? 1 : 0.55}
    />
  )
}

function Marker({ lat, lng, color = '#ffffff', size = 0.045, pulse }) {
  const ring = useRef()
  const pos = useMemo(() => latLngToVec(lat, lng, R + 0.01), [lat, lng])
  const quat = useMemo(() => {
    const q = new THREE.Quaternion()
    q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pos.clone().normalize())
    return q
  }, [pos])
  useFrame(({ clock }) => {
    if (!ring.current) return
    const t = (clock.elapsedTime * 0.8) % 1
    ring.current.scale.setScalar(1 + t * 3)
    ring.current.material.opacity = 1 - t
  })
  return (
    <group position={pos} quaternion={quat}>
      <mesh>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      {pulse && (
        <mesh ref={ring}>
          <ringGeometry args={[size * 1.2, size * 1.6, 32]} />
          <meshBasicMaterial color={color} transparent side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}

function Earth({ destinos, active }) {
  const g = useRef()
  const drag = useRef({ down: false, x: 0, y: 0, ox: 0, oy: 0 })
  const target = useRef({ x: 0, y: 0 })

  // gira o globo para mostrar a rota ativa (ponto médio entre SP e destino)
  const d = destinos[active]
  const midLng = (SP.lng + d.lng) / 2
  const midLat = (SP.lat + d.lat) / 2
  target.current = { y: -toRad(midLng), x: toRad(midLat) * 0.7 }

  useFrame((_, dt) => {
    if (!g.current) return
    const k = 1 - Math.pow(0.02, dt)
    const ty = target.current.y + drag.current.ox
    const tx = target.current.x + drag.current.oy
    // menor caminho angular
    let diff = ty - g.current.rotation.y
    diff = Math.atan2(Math.sin(diff), Math.cos(diff))
    g.current.rotation.y += diff * k
    g.current.rotation.x += (tx - g.current.rotation.x) * k
    if (!drag.current.down) {
      drag.current.ox *= 1 - k * 0.5
      drag.current.oy *= 1 - k * 0.5
    }
  })

  return (
    <group
      ref={g}
      onPointerDown={(e) => {
        drag.current.down = true
        drag.current.x = e.clientX
        drag.current.y = e.clientY
      }}
      onPointerUp={() => (drag.current.down = false)}
      onPointerLeave={() => (drag.current.down = false)}
      onPointerMove={(e) => {
        if (!drag.current.down) return
        drag.current.ox += (e.clientX - drag.current.x) * 0.006
        drag.current.oy += (e.clientY - drag.current.y) * 0.004
        drag.current.oy = Math.max(-0.8, Math.min(0.8, drag.current.oy))
        drag.current.x = e.clientX
        drag.current.y = e.clientY
      }}
    >
      <mesh>
        <sphereGeometry args={[R, 64, 64]} />
        <meshStandardMaterial color="#0d2a40" roughness={0.9} metalness={0.1} />
      </mesh>
      {/* atmosfera */}
      <mesh scale={1.06}>
        <sphereGeometry args={[R, 48, 48]} />
        <meshBasicMaterial color="#0a7cc1" transparent opacity={0.07} side={THREE.BackSide} />
      </mesh>
      <LandDots />
      {destinos.map((dest, i) => (
        <Arc key={dest.nome} to={dest} active={i === active} />
      ))}
      {destinos.map((dest, i) => (
        <Marker key={dest.nome} lat={dest.lat} lng={dest.lng} color={i === active ? '#8fdcf5' : '#ffffff'} pulse={i === active} />
      ))}
      <Marker lat={SP.lat} lng={SP.lng} color="#8fdcf5" size={0.06} pulse />
    </group>
  )
}

export default function Globe({ destinos, active }) {
  return (
    <Canvas camera={{ position: [0, 0, 5.7], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 3, 5]} intensity={1.4} color="#a9dcf5" />
      <pointLight position={[-6, -2, -4]} intensity={20} color="#0a7cc1" />
      <Earth destinos={destinos} active={active} />
    </Canvas>
  )
}
