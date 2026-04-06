import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Sphere, Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((_, delta) => {
    if (meshRef.current) {
      // Make the globe go round and round
      meshRef.current.rotation.y += delta * 0.15
    }
  })

  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Sphere ref={meshRef} args={[2.4, 64, 64]}>
           {/* Detailed 3D material to make it look premium */}
          <meshStandardMaterial 
            color="#477339" 
            roughness={0.65}
            metalness={0.1}
          />
        </Sphere>
      </Float>

      {/* Floating civic activity indicators / nature particles */}
      <Sparkles count={120} scale={6} size={4} speed={0.4} opacity={0.8} color="#c4a265" />
      <Sparkles count={80} scale={7} size={2} speed={0.6} opacity={0.5} color="#ffffff" />
    </group>
  )
}

export default function Globe3D() {
  return (
    <div className="w-full aspect-square max-h-[600px] relative z-10 cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        {/* Complex lighting setup to give it that cinematic rim-lit 3D look */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={1.2} color="#153610" />
        <spotLight position={[0, 10, 0]} intensity={0.8} color="#c4a265" penumbra={1} />
        
        <Earth />
        
        {/* Allow users to interact with the 3D object */}
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.8} 
        />
      </Canvas>
    </div>
  )
}
