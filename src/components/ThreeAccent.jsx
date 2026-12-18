import { Canvas } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'

function BrassForm() {
  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.45}>
      <mesh rotation={[0.4, 0.2, 0.2]} castShadow>
        <torusKnotGeometry args={[0.82, 0.22, 180, 24, 2, 3]} />
        <meshStandardMaterial color="#b89561" metalness={0.86} roughness={0.22} />
      </mesh>
      <mesh position={[0, -1.45, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.8, 0.8, 0.12, 64]} />
        <meshStandardMaterial color="#51402b" metalness={0.8} roughness={0.3} />
      </mesh>
    </Float>
  )
}

export default function ThreeAccent() {
  return (
    <div className="three-accent" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 5.1], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 4, 5]} intensity={2.2} />
        <pointLight position={[-3, -2, 2]} color="#d5a86c" intensity={1.4} />
        <BrassForm />
        <Environment preset="studio" />
      </Canvas>
    </div>
  )
}
