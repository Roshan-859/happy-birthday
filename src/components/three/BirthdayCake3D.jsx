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
      flameRef.current.scale.y = 1 + Math.sin(t * 14 + position[0] * 10) * 0.16;
      flameRef.current.scale.x = 1 + Math.cos(t * 11 + position[2] * 8) * 0.1;
      flameRef.current.rotation.z = Math.sin(t * 9 + position[0]) * 0.1;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 0.75 + Math.sin(t * 16 + position[0] * 5) * 0.18;
    }
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (onToggle) onToggle();
      }}
    >
      {/* Candle Stick */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.045, 0.048, 0.44, 12]} />
        <meshStandardMaterial color="#fff1f2" roughness={0.35} />
      </mesh>
      {/* Pastel stripe */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.047, 0.047, 0.14, 12]} />
        <meshStandardMaterial color="#f472b6" roughness={0.35} />
      </mesh>
      {/* Wick */}
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.06, 6]} />
        <meshStandardMaterial color="#451a03" />
      </mesh>

      {/* Realistic Flickering Flame */}
      {lit && (
        <group ref={flameRef} position={[0, 0.56, 0]}>
          <mesh scale={[0.7, 1.35, 0.7]}>
            <sphereGeometry args={[0.055, 10, 10]} />
            <meshBasicMaterial color="#fb923c" transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, -0.01, 0]} scale={[0.45, 0.95, 0.45]}>
            <sphereGeometry args={[0.045, 8, 8]} />
            <meshBasicMaterial color="#fef9c3" />
          </mesh>
          <pointLight ref={lightRef} color="#fde047" intensity={0.8} distance={2.5} />
        </group>
      )}
    </group>
  );
}

function FloatingBalloon({ position, color, speed }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(t * speed + position[0]) * 0.25;
    ref.current.rotation.z = Math.sin(t * 0.8 + position[0]) * 0.08;
  });

  return (
    <group ref={ref} position={position}>
      <mesh scale={[0.88, 1.12, 0.88]}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.18}
          metalness={0.1}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
      {/* String */}
      <mesh position={[0, -0.58, 0]}>
        <cylinderGeometry args={[0.005, 0.005, 0.65, 6]} />
        <meshBasicMaterial color="#e9d5ff" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export function BirthdayCake3D({ candlesLit, onToggleCandle }) {
  const cakeGroupRef = useRef();

  const sprinkles = useMemo(() => {
    const colors = ['#f472b6', '#fde047', '#a855f7', '#60a5fa', '#34d399'];
    const items = [];
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2;
      const tier = i % 2 === 0 ? 1 : 0;
      const r = tier === 0 ? 1.12 : 0.82;
      const y = tier === 0 ? -0.15 + Math.sin(i * 3) * 0.14 : 0.42 + Math.cos(i * 2) * 0.1;
      items.push({
        pos: [Math.cos(angle) * r, y, Math.sin(angle) * r],
        rot: [Math.random() * Math.PI, angle, Math.random() * Math.PI],
        color: colors[i % colors.length],
      });
    }
    return items;
  }, []);

  const candlePositions = useMemo(
    () => [
      [0, 1.05, 0],
      [-0.32, 1.05, 0.2],
      [0.32, 1.05, 0.2],
      [-0.22, 1.05, -0.26],
      [0.22, 1.05, -0.26],
    ],
    []
  );

  useFrame((state) => {
    if (cakeGroupRef.current) {
      cakeGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.06 - 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} color="#fff7ed" />
      <pointLight position={[-4, 3, -3]} intensity={0.7} color="#f472b6" />

      <group ref={cakeGroupRef}>
        {/* Cake Stand */}
        <mesh position={[0, -0.62, 0]}>
          <cylinderGeometry args={[1.45, 1.35, 0.12, 32]} />
          <meshStandardMaterial color="#fef3c7" roughness={0.2} metalness={0.45} />
        </mesh>
        <mesh position={[0, -0.82, 0]}>
          <cylinderGeometry args={[0.25, 0.55, 0.32, 24]} />
          <meshStandardMaterial color="#fde68a" roughness={0.25} metalness={0.45} />
        </mesh>

        {/* Bottom Tier - Pastel Pink */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[1.15, 1.18, 0.68, 32]} />
          <meshStandardMaterial color="#fbcfe8" roughness={0.45} />
        </mesh>
        {/* Bottom Tier Frosting Rim */}
        <mesh position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.12, 0.075, 10, 32]} />
          <meshStandardMaterial color="#fff1f2" roughness={0.3} />
        </mesh>

        {/* Middle Tier - Dreamy Lavender */}
        <mesh position={[0, 0.38, 0]}>
          <cylinderGeometry args={[0.84, 0.87, 0.58, 32]} />
          <meshStandardMaterial color="#e9d5ff" roughness={0.45} />
        </mesh>
        {/* Middle Tier Frosting Rim */}
        <mesh position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.065, 10, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.3} />
        </mesh>

        {/* Top Tier - Soft Strawberry Cream */}
        <mesh position={[0, 0.86, 0]}>
          <cylinderGeometry args={[0.56, 0.58, 0.42, 32]} />
          <meshStandardMaterial color="#f9a8d4" roughness={0.4} />
        </mesh>

        {/* Sprinkles */}
        {sprinkles.map((s, idx) => (
          <mesh key={idx} position={s.pos} rotation={s.rot}>
            <capsuleGeometry args={[0.022, 0.06, 4, 6]} />
            <meshStandardMaterial color={s.color} roughness={0.25} />
          </mesh>
        ))}

        {/* 5 Interactive Glowing Candles */}
        {candlePositions.map((pos, idx) => (
          <Candle
            key={idx}
            position={pos}
            lit={candlesLit[idx]}
            onToggle={() => onToggleCandle && onToggleCandle(idx)}
          />
        ))}
      </group>

      {/* Floating Pastel Balloons */}
      <FloatingBalloon position={[-2.1, 1.1, -1.2]} color="#f472b6" speed={1.1} />
      <FloatingBalloon position={[2.15, 0.9, -1.1]} color="#c084fc" speed={0.95} />
      <FloatingBalloon position={[-1.75, 1.65, -2.1]} color="#fde68a" speed={0.85} />
      <FloatingBalloon position={[1.8, 1.55, -2.2]} color="#f9a8d4" speed={1.05} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.2}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}
