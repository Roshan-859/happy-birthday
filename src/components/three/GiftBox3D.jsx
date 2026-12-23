import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function BurstSparkles({ active }) {
  const ref = useRef();
  const count = 90;
  const { velocities, colors } = useMemo(() => {
    const vel = [];
    const col = new Float32Array(count * 3);
    const palette = ['#fff7ed', '#fde68a', '#f9a8d4', '#c4b5fd'].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.1 + Math.random() * 2.5;
      vel.push([
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.abs(Math.cos(phi)) * speed + 0.7,
        Math.sin(phi) * Math.sin(theta) * speed,
      ]);
      const c = palette[Math.floor(Math.random() * palette.length)];
      col.set([c.r, c.g, c.b], i * 3);
    }
    return { velocities: vel, colors: col };
  }, []);
  const positions = useMemo(() => new Float32Array(count * 3), []);

  useFrame((_, delta) => {
    if (!active || !ref.current) return;
    const attr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      attr.array[i * 3] += velocities[i][0] * delta;
      attr.array[i * 3 + 1] += velocities[i][1] * delta;
      attr.array[i * 3 + 2] += velocities[i][2] * delta;
      velocities[i][1] -= delta * 2.8;
    }
    attr.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <points ref={ref} position={[0, 0.15, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.105} vertexColors transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function Ribbon({ position, rotation = [0, 0, 0], size = [1, 0.035, 0.12] }) {
  return (
    <mesh position={position} rotation={rotation} castShadow>
      <boxGeometry args={size} />
      <meshPhysicalMaterial color="#f8d76a" metalness={0.72} roughness={0.24} clearcoat={1} clearcoatRoughness={0.18} />
    </mesh>
  );
}

export function GiftBox3D({ isOpening, onOpen }) {
  const groupRef = useRef();
  const lidRef = useRef();
  const glowRef = useRef();
  const leftFlapRef = useRef();
  const rightFlapRef = useRef();
  const frontFlapRef = useRef();
  const backFlapRef = useRef();
  const [hovered, setHovered] = useState(false);
  const targetLid = useRef(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current || !lidRef.current) return;

    if (!isOpening) {
      groupRef.current.position.y = Math.sin(t * 1.45) * 0.07;
      groupRef.current.rotation.y = Math.sin(t * 0.42) * 0.12 + (hovered ? 0.12 : 0);
      const s = hovered ? 1.035 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(s, s, s), delta * 4);
      if (glowRef.current) glowRef.current.intensity = 0.45 + Math.sin(t * 2.2) * 0.12 + (hovered ? 0.25 : 0);
    } else {
      // A short physical pause, then the lid lifts, tilts and drifts backwards.
      const elapsed = state.clock.elapsedTime - (targetLid.current || state.clock.elapsedTime);
      const lidDelay = 0.18;
      const open = Math.max(0, Math.min(1, (elapsed - lidDelay) / 0.72));
      const eased = 1 - Math.pow(1 - open, 3);
      lidRef.current.position.y = THREE.MathUtils.lerp(0.68, 2.05, eased);
      lidRef.current.position.z = THREE.MathUtils.lerp(0, -0.72, eased);
      lidRef.current.rotation.x = THREE.MathUtils.lerp(0, -1.12, eased);
      lidRef.current.rotation.z = THREE.MathUtils.lerp(0, -0.18, eased);

      const flapOpen = Math.max(0, Math.min(1, (elapsed - 0.12) / 0.48));
      const flapEase = 1 - Math.pow(1 - flapOpen, 3);
      if (leftFlapRef.current) leftFlapRef.current.rotation.z = THREE.MathUtils.lerp(0, 0.95, flapEase);
      if (rightFlapRef.current) rightFlapRef.current.rotation.z = THREE.MathUtils.lerp(0, -0.95, flapEase);
      if (frontFlapRef.current) frontFlapRef.current.rotation.x = THREE.MathUtils.lerp(0, -0.9, flapEase);
      if (backFlapRef.current) backFlapRef.current.rotation.x = THREE.MathUtils.lerp(0, 0.9, flapEase);
      groupRef.current.rotation.y += delta * 0.16;
      if (glowRef.current) glowRef.current.intensity = THREE.MathUtils.lerp(glowRef.current.intensity, 3.2, delta * 2.2);
    }
  });

  React.useEffect(() => {
    if (isOpening) targetLid.current = null;
  }, [isOpening]);

  const boxMaterial = <meshPhysicalMaterial color="#e98bbd" roughness={0.3} metalness={0.08} clearcoat={0.85} clearcoatRoughness={0.22} />;
  const goldMaterial = <meshPhysicalMaterial color="#f7d66b" roughness={0.25} metalness={0.7} clearcoat={1} />;
  return (
    <group
      ref={groupRef}
      onClick={(e) => { e.stopPropagation(); if (!isOpening && onOpen) onOpen(); }}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      <pointLight ref={glowRef} position={[0, 0.5, 0]} color="#ffd6f0" intensity={0.5} distance={5} />
      {/* Soft contact shadow and glossy presentation plinth */}
      <mesh position={[0, -0.78, 0]} receiveShadow>
        <cylinderGeometry args={[1.12, 1.18, 0.12, 64]} />
        <meshPhysicalMaterial color="#f8e8f3" roughness={0.28} metalness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0, -0.69, 0]}>
        <cylinderGeometry args={[1.04, 1.04, 0.035, 64]} />
        {goldMaterial}
      </mesh>

      {/* Main box with softly rounded visual edges */}
      <mesh position={[0, -0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.52, 1.18, 1.52, 3, 3, 3]} />
        {boxMaterial}
      </mesh>
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[0.22, 1.19, 1.535]} />
        {goldMaterial}
      </mesh>
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[1.535, 1.19, 0.22]} />
        {goldMaterial}
      </mesh>

      {/* Four folding paper flaps unfold as the lid rises */}
      <group ref={leftFlapRef} position={[-0.73, 0.55, 0]}>
        <mesh position={[0.36, 0, 0]} rotation={[0, 0, 0]}>
          <boxGeometry args={[0.72, 0.055, 1.46]} />
          <meshPhysicalMaterial color="#f4b7d6" roughness={0.42} clearcoat={0.35} side={THREE.DoubleSide} />
        </mesh>
        <Ribbon position={[0.36, 0.031, 0]} size={[0.72, 0.018, 0.12]} />
      </group>
      <group ref={rightFlapRef} position={[0.73, 0.55, 0]}>
        <mesh position={[-0.36, 0, 0]}>
          <boxGeometry args={[0.72, 0.055, 1.46]} />
          <meshPhysicalMaterial color="#f4b7d6" roughness={0.42} clearcoat={0.35} side={THREE.DoubleSide} />
        </mesh>
        <Ribbon position={[-0.36, 0.031, 0]} size={[0.72, 0.018, 0.12]} />
      </group>
      <group ref={frontFlapRef} position={[0, 0.55, 0.73]}>
        <mesh position={[0, 0, -0.36]}>
          <boxGeometry args={[1.46, 0.055, 0.72]} />
          <meshPhysicalMaterial color="#edabd0" roughness={0.42} clearcoat={0.35} side={THREE.DoubleSide} />
        </mesh>
      </group>
      <group ref={backFlapRef} position={[0, 0.55, -0.73]}>
        <mesh position={[0, 0, 0.36]}>
          <boxGeometry args={[1.46, 0.055, 0.72]} />
          <meshPhysicalMaterial color="#edabd0" roughness={0.42} clearcoat={0.35} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Warm tissue-paper lining and hidden surprise glow */}
      <mesh position={[0, 0.54, 0]}>
        <boxGeometry args={[1.34, 0.025, 1.34]} />
        <meshStandardMaterial color="#fff0f7" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.88, 0]}>
        <sphereGeometry args={[0.34, 32, 32]} />
        <meshBasicMaterial color="#fff1a8" transparent opacity={isOpening ? 0.82 : 0.12} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <torusGeometry args={[0.43, 0.018, 8, 48]} />
        <meshBasicMaterial color="#ffe9a6" transparent opacity={isOpening ? 0.9 : 0.16} />
      </mesh>

      {/* Lift-off lid with inset rim and satin ribbon */}
      <group ref={lidRef} position={[0, 0.68, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.68, 0.28, 1.68, 2, 2, 2]} />
          <meshPhysicalMaterial color="#d9b5f1" roughness={0.26} metalness={0.08} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, -0.145, 0]}>
          <boxGeometry args={[1.52, 0.035, 1.52]} />
          <meshPhysicalMaterial color="#f2dffb" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[1.7, 0.035, 0.2]} />
          {goldMaterial}
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[0.2, 0.035, 1.7]} />
          {goldMaterial}
        </mesh>
        {/* Soft satin bow */}
        <mesh position={[-0.22, 0.34, 0]} rotation={[0.15, 0, 0.48]} scale={[1, 0.7, 0.42]}>
          <torusGeometry args={[0.22, 0.075, 16, 40]} />
          <meshPhysicalMaterial color="#f5d36f" metalness={0.55} roughness={0.28} clearcoat={1} />
        </mesh>
        <mesh position={[0.22, 0.34, 0]} rotation={[-0.15, 0, -0.48]} scale={[1, 0.7, 0.42]}>
          <torusGeometry args={[0.22, 0.075, 16, 40]} />
          <meshPhysicalMaterial color="#f5d36f" metalness={0.55} roughness={0.28} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.34, 0]}>
          <sphereGeometry args={[0.105, 24, 24]} />
          {goldMaterial}
        </mesh>
      </group>
      <BurstSparkles active={isOpening} />
    </group>
  );
}
