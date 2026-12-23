import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function Candle({ position, lit, onToggle }) {
  const flameRef = useRef();
  const lightRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!lit) return;
    if (flameRef.current) {
      flameRef.current.scale.y = 1 + Math.sin(t * 13 + position[0] * 10) * 0.12;
      flameRef.current.scale.x = 1 + Math.cos(t * 10 + position[2] * 8) * 0.07;
      flameRef.current.rotation.z = Math.sin(t * 8 + position[0]) * 0.075;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 0.85 + Math.sin(t * 17 + position[0] * 5) * 0.22;
    }
  });

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onToggle?.(); }}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.048, 0.44, 20]} />
        <meshStandardMaterial color="#fff7f8" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.047, 0.047, 0.14, 20]} />
        <meshStandardMaterial color="#f472b6" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.06, 8]} />
        <meshStandardMaterial color="#451a03" />
      </mesh>
      {lit && (
        <group ref={flameRef} position={[0, 0.56, 0]}>
          <mesh scale={[0.72, 1.3, 0.72]}>
            <sphereGeometry args={[0.055, 16, 16]} />
            <meshBasicMaterial color="#fb923c" transparent opacity={0.9} />
          </mesh>
          <mesh position={[0, -0.015, 0]} scale={[0.42, 0.92, 0.42]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshBasicMaterial color="#fffde7" />
          </mesh>
          <pointLight ref={lightRef} color="#ffbf5e" intensity={0.9} distance={2.8} />
        </group>
      )}
    </group>
  );
}

function FloatingBalloon({ position, color, speed }) {
  const ref = useRef();
  const stringRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    const sway = Math.sin(t * speed + position[0]) * 0.12;
    ref.current.position.y = position[1] + Math.sin(t * speed + position[0]) * 0.22;
    ref.current.rotation.z = sway;
    if (stringRef.current) stringRef.current.rotation.z = -sway * 0.55;
  });

  return (
    <group ref={ref} position={position}>
      <mesh scale={[0.86, 1.12, 0.86]} castShadow>
        <sphereGeometry args={[0.28, 32, 24]} />
        <meshPhysicalMaterial color={color} roughness={0.22} metalness={0.02} clearcoat={0.8} clearcoatRoughness={0.18} />
      </mesh>
      <mesh position={[0, -0.32, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.065, 0.12, 16]} />
        <meshStandardMaterial color={color} roughness={0.32} />
      </mesh>
      <group ref={stringRef} position={[0, -0.36, 0]}>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.0025, 0.0025, 0.6, 6]} />
          <meshBasicMaterial color="#e9d5ff" transparent opacity={0.75} />
        </mesh>
      </group>
    </group>
  );
}

export function BirthdayCake3D({ candlesLit, onToggleCandle }) {
  const cakeGroupRef = useRef();

  const sprinkles = useMemo(() => {
    const colors = ['#f472b6', '#fde047', '#a855f7', '#60a5fa', '#34d399'];
    return Array.from({ length: 42 }, (_, i) => {
      const angle = (i / 42) * Math.PI * 2;
      const tier = i % 2 === 0 ? 1 : 0;
      const r = tier === 0 ? 1.12 : 0.82;
      const y = tier === 0 ? -0.15 + Math.sin(i * 3) * 0.14 : 0.42 + Math.cos(i * 2) * 0.1;
      return {
        pos: [Math.cos(angle) * r, y, Math.sin(angle) * r],
        rot: [Math.random() * Math.PI, angle, Math.random() * Math.PI],
        color: colors[i % colors.length],
      };
    });
  }, []);

  const candlePositions = useMemo(() => [
    [0, 1.05, 0], [-0.32, 1.05, 0.2], [0.32, 1.05, 0.2],
    [-0.22, 1.05, -0.26], [0.22, 1.05, -0.26],
  ], []);

  useFrame((state) => {
    if (cakeGroupRef.current) {
      cakeGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.025 - 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.58} />
      <directionalLight position={[4, 6, 5]} intensity={1.45} color="#fff7ed" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-4, 3, -3]} intensity={0.8} color="#f472b6" />
      <pointLight position={[2, 1, 3]} intensity={0.35} color="#fde68a" />

      <group ref={cakeGroupRef}>
        <mesh position={[0, -0.62, 0]} receiveShadow>
          <cylinderGeometry args={[1.45, 1.35, 0.12, 64]} />
          <meshPhysicalMaterial color="#fff1c9" roughness={0.22} metalness={0.28} clearcoat={0.75} />
        </mesh>
        <mesh position={[0, -0.82, 0]}>
          <cylinderGeometry args={[0.25, 0.55, 0.32, 32]} />
          <meshPhysicalMaterial color="#fde68a" roughness={0.24} metalness={0.32} clearcoat={0.7} />
        </mesh>

        <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.18, 0.68, 64]} />
          <meshPhysicalMaterial color="#fbcfe8" roughness={0.38} clearcoat={0.32} />
        </mesh>
        <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.12, 0.075, 16, 64]} />
          <meshPhysicalMaterial color="#fff7f8" roughness={0.28} clearcoat={0.5} />
        </mesh>

        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.84, 0.87, 0.58, 64]} />
          <meshPhysicalMaterial color="#e9d5ff" roughness={0.36} clearcoat={0.35} />
        </mesh>
        <mesh position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.065, 16, 64]} />
          <meshPhysicalMaterial color="#ffffff" roughness={0.25} clearcoat={0.55} />
        </mesh>

        <mesh position={[0, 0.86, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.56, 0.58, 0.42, 64]} />
          <meshPhysicalMaterial color="#f9a8d4" roughness={0.34} clearcoat={0.4} />
        </mesh>

        {sprinkles.map((s, idx) => (
          <mesh key={idx} position={s.pos} rotation={s.rot}>
            <capsuleGeometry args={[0.018, 0.05, 4, 8]} />
            <meshStandardMaterial color={s.color} roughness={0.32} />
          </mesh>
        ))}

        {candlePositions.map((pos, idx) => (
          <Candle key={idx} position={pos} lit={candlesLit[idx]} onToggle={() => onToggleCandle?.(idx)} />
        ))}
      </group>

      <FloatingBalloon position={[-2.1, 1.1, -1.2]} color="#f472b6" speed={0.72} />
      <FloatingBalloon position={[2.15, 0.9, -1.1]} color="#c084fc" speed={0.66} />
      <FloatingBalloon position={[-1.75, 1.65, -2.1]} color="#fde68a" speed={0.58} />
      <FloatingBalloon position={[1.8, 1.55, -2.2]} color="#f9a8d4" speed={0.7} />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.65} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.1} />
    </>
  );
}
