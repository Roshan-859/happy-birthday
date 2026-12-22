import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function MoonScene3D() {
  const moonRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (moonRef.current) {
      moonRef.current.rotation.y = t * 0.18;
      moonRef.current.position.y = Math.sin(t * 0.9) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.22;
      ringRef.current.rotation.x = 0.95 + Math.sin(t * 0.5) * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} color="#e9d5ff" />
      <pointLight position={[3, 3, 4]} intensity={1.6} color="#fef3c7" />
      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#f472b6" />

      <group ref={moonRef}>
        {/* Glowing Moon Sphere */}
        <mesh>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshStandardMaterial
            color="#fef9c3"
            emissive="#fde68a"
            emissiveIntensity={0.45}
            roughness={0.55}
            metalness={0.05}
          />
        </mesh>

        {/* Subtle Moon Craters */}
        <mesh position={[0.42, 0.35, 0.85]}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color="#fde68a" roughness={0.7} />
        </mesh>
        <mesh position={[-0.38, -0.22, 0.9]}>
          <sphereGeometry args={[0.2, 12, 12]} />
          <meshStandardMaterial color="#fde68a" roughness={0.7} />
        </mesh>
        <mesh position={[0.12, -0.55, 0.82]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#fde68a" roughness={0.7} />
        </mesh>

        {/* Soft Halo */}
        <mesh scale={1.26}>
          <sphereGeometry args={[1.05, 24, 24]} />
          <meshBasicMaterial
            color="#fef08a"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Dreamy Starlight Ring */}
      <mesh ref={ringRef} rotation={[1.0, 0.2, 0]}>
        <torusGeometry args={[1.65, 0.025, 10, 64]} />
        <meshBasicMaterial color="#f9a8d4" transparent opacity={0.55} />
      </mesh>
    </>
  );
}
