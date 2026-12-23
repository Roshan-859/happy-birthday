import React, { useMemo, useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function BurstSparkles({ active }) {
  const ref = useRef();
  const count = 72;
  const { velocities, colors } = useMemo(() => {
    const vel = [];
    const col = new Float32Array(count * 3);
    const palette = ['#fde047', '#f472b6', '#c084fc', '#ffffff'].map((c) => new THREE.Color(c));
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const speed = 1.2 + Math.random() * 2.4;
      vel.push([
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.abs(Math.cos(phi)) * speed + 0.8,
        Math.sin(phi) * Math.sin(theta) * speed,
      ]);
      const c = palette[i % palette.length];
      col.set([c.r, c.g, c.b], i * 3);
    }
    return { velocities: vel, colors: col };
  }, []);
  const positions = useMemo(() => new Float32Array(count * 3), []);

  useFrame((_, delta) => {
    if (!active || !ref.current) return;
    const pos = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      pos.array[i * 3] += velocities[i][0] * delta;
      pos.array[i * 3 + 1] += velocities[i][1] * delta;
      pos.array[i * 3 + 2] += velocities[i][2] * delta;
      velocities[i][1] -= delta * 2.6;
    }
    pos.needsUpdate = true;
  });

  if (!active) return null;
  return (
    <points ref={ref} position={[0, 0.48, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.105} vertexColors transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function FloatingGiftLight({ active }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (!ref.current || !active) return;
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, 1.85, delta * 1.8);
    ref.current.rotation.y += delta * 1.3;
    ref.current.rotation.x += delta * 0.5;
  });
  if (!active) return null;
  return (
    <group ref={ref} position={[0, 0.48, 0]}>
      <mesh>
        <icosahedronGeometry args={[0.28, 1]} />
        <meshBasicMaterial color="#fff4b8" wireframe transparent opacity={0.8} />
      </mesh>
      <pointLight intensity={2.5} distance={4} color="#fff0a8" />
    </group>
  );
}

export function GiftBox3D({ isOpening, onOpen }) {
  const groupRef = useRef();
  const lidRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [openedAt, setOpenedAt] = useState(null);

  useEffect(() => {
    if (isOpening) setOpenedAt(null);
  }, [isOpening]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current || !lidRef.current) return;

    if (!isOpening) {
      groupRef.current.position.y = Math.sin(t * 1.45) * 0.075;
      groupRef.current.rotation.y = Math.sin(t * 0.55) * 0.16 + (hovered ? 0.12 : 0);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, delta * 4);
      const targetScale = hovered ? 1.045 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 5);
      if (glowRef.current) glowRef.current.intensity = 0.65 + Math.sin(t * 2.2) * 0.16 + (hovered ? 0.3 : 0);
      return;
    }

    if (openedAt === null) setOpenedAt(t);
    const elapsed = openedAt === null ? 0 : t - openedAt;

    // A short, weighted rattle before the lid releases.
    if (elapsed < 0.42) {
      const shake = Math.sin(elapsed * 48) * (1 - elapsed / 0.42);
      groupRef.current.rotation.z = shake * 0.045;
      groupRef.current.rotation.x = Math.cos(elapsed * 42) * 0.025 * (1 - elapsed / 0.42);
      groupRef.current.position.y = Math.abs(shake) * 0.035;
    } else {
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, delta * 8);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, 0, delta * 8);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -0.035, delta * 3);
    }

    // The lid rotates from its rear hinge, then settles with a tiny bounce.
    const openProgress = THREE.MathUtils.clamp((elapsed - 0.32) / 0.72, 0, 1);
    const eased = 1 - Math.pow(1 - openProgress, 3);
    const targetAngle = -1.72 * eased + (openProgress > 0.92 ? Math.sin((elapsed - 1.04) * 9) * 0.025 * Math.exp(-(elapsed - 1.04) * 3) : 0);
    lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetAngle, delta * 9);
    lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 0.5 + 0.08 * eased, delta * 7);
    if (glowRef.current) {
      const targetGlow = elapsed < 0.38 ? 1.2 : 4.5 + Math.sin(elapsed * 5) * 0.45;
      glowRef.current.intensity = THREE.MathUtils.lerp(glowRef.current.intensity, targetGlow, delta * 4);
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => { e.stopPropagation(); if (!isOpening && onOpen) onOpen(); }}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      <pointLight ref={glowRef} position={[0, 0.38, 0.15]} color="#ffd9f1" intensity={0.8} distance={7} />

      {/* Soft shadow beneath the present */}
      <mesh position={[0, -0.735, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.12, 48]} />
        <meshBasicMaterial color="#7e438e" transparent opacity={0.16} />
      </mesh>

      {/* Main box with softly rounded-looking edges */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.5, 1.2, 1.5]} />
        <meshStandardMaterial color="#ed91c5" roughness={0.34} metalness={0.04} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.525, 1.205, 0.24]} />
        <meshStandardMaterial color="#f8d66d" roughness={0.28} metalness={0.24} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[0.24, 1.205, 1.525]} />
        <meshStandardMaterial color="#f8d66d" roughness={0.28} metalness={0.24} />
      </mesh>

      {/* A warm glow becomes visible inside as the lid opens */}
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.36, 24, 24]} />
        <meshBasicMaterial color="#fff0a6" transparent opacity={isOpening ? 0.72 : 0.08} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <torusGeometry args={[0.42, 0.018, 8, 48]} />
        <meshBasicMaterial color="#fff4c4" transparent opacity={isOpening ? 0.85 : 0.08} />
      </mesh>

      {/* Lid pivot is placed along the rear edge for a true hinge-like opening */}
      <group ref={lidRef} position={[0, 0.5, -0.65]}>
        <mesh position={[0, 0.16, 0.65]}>
          <boxGeometry args={[1.64, 0.32, 1.64]} />
          <meshStandardMaterial color="#d9b5f4" roughness={0.3} metalness={0.06} />
        </mesh>
        <mesh position={[0, 0.16, 0.65]}>
          <boxGeometry args={[1.66, 0.33, 0.25]} />
          <meshStandardMaterial color="#f8d66d" roughness={0.25} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.16, 0.65]}>
          <boxGeometry args={[0.25, 0.33, 1.66]} />
          <meshStandardMaterial color="#f8d66d" roughness={0.25} metalness={0.25} />
        </mesh>
        <mesh position={[-0.23, 0.42, 0.65]} rotation={[0, 0, 0.5]}>
          <torusGeometry args={[0.2, 0.055, 12, 28]} />
          <meshStandardMaterial color="#f8d66d" roughness={0.24} metalness={0.25} />
        </mesh>
        <mesh position={[0.23, 0.42, 0.65]} rotation={[0, 0, -0.5]}>
          <torusGeometry args={[0.2, 0.055, 12, 28]} />
          <meshStandardMaterial color="#f8d66d" roughness={0.24} metalness={0.25} />
        </mesh>
        <mesh position={[0, 0.4, 0.65]}>
          <sphereGeometry args={[0.095, 20, 20]} />
          <meshStandardMaterial color="#f4c94f" roughness={0.22} metalness={0.3} />
        </mesh>
      </group>

      <BurstSparkles active={isOpening} />
      <FloatingGiftLight active={isOpening} />
    </group>
  );
}
