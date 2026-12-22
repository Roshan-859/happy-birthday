import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function BurstSparkles({ active }) {
  const ref = useRef();
  const count = 48;

  const { velocities, colors } = useMemo(() => {
    const vel = [];
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#fde047'),
      new THREE.Color('#f472b6'),
      new THREE.Color('#c084fc'),
      new THREE.Color('#ffffff'),
    ];
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.65;
      const speed = 2.2 + Math.random() * 2.8;
      vel.push([
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + 1.2,
        Math.sin(phi) * Math.sin(theta) * speed,
      ]);
      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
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
      velocities[i][1] -= delta * 2.2;
    }
    pos.needsUpdate = true;
  });

  if (!active) return null;

  return (
    <points ref={ref} position={[0, 0.45, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        vertexColors
        transparent
        opacity={0.95}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export function GiftBox3D({ isOpening, onOpen }) {
  const groupRef = useRef();
  const lidRef = useRef();
  const glowRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current || !lidRef.current) return;

    if (!isOpening) {
      // Gentle magical float & sway
      groupRef.current.position.y = Math.sin(t * 1.8) * 0.14;
      groupRef.current.rotation.y = Math.sin(t * 0.7) * 0.28 + (hovered ? 0.2 : 0);
      const targetScale = hovered ? 1.07 : 1;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        delta * 6
      );
      if (glowRef.current) {
        glowRef.current.intensity = 1.6 + Math.sin(t * 3) * 0.4 + (hovered ? 0.8 : 0);
      }
    } else {
      // Lid flies up and tilts open
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        2.3,
        delta * 4.2
      );
      lidRef.current.position.z = THREE.MathUtils.lerp(
        lidRef.current.position.z,
        -1.2,
        delta * 3.5
      );
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        -1.35,
        delta * 4.2
      );
      groupRef.current.rotation.y += delta * 1.2;
      if (glowRef.current) {
        glowRef.current.intensity = THREE.MathUtils.lerp(
          glowRef.current.intensity,
          7,
          delta * 4
        );
      }
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        if (!isOpening && onOpen) onOpen();
      }}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Inner magical glow */}
      <pointLight ref={glowRef} position={[0, 0.55, 0.2]} color="#f9a8d4" intensity={2} distance={6} />

      {/* Gift Box Base */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.5, 1.2, 1.5]} />
        <meshStandardMaterial
          color="#f9a8d4"
          roughness={0.28}
          metalness={0.08}
          emissive="#ec4899"
          emissiveIntensity={0.14}
        />
      </mesh>

      {/* Vertical Ribbons on Base */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[1.53, 1.21, 0.28]} />
        <meshStandardMaterial
          color="#fde047"
          roughness={0.22}
          metalness={0.35}
          emissive="#f59e0b"
          emissiveIntensity={0.18}
        />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[0.28, 1.21, 1.53]} />
        <meshStandardMaterial
          color="#fde047"
          roughness={0.22}
          metalness={0.35}
          emissive="#f59e0b"
          emissiveIntensity={0.18}
        />
      </mesh>

      {/* Glowing core inside the box */}
      <mesh position={[0, 0.35, 0]}>
        <sphereGeometry args={[0.42, 16, 16]} />
        <meshBasicMaterial color="#fef08a" transparent opacity={isOpening ? 0.95 : 0.25} />
      </mesh>

      {/* Animated Lid + Bow */}
      <group ref={lidRef} position={[0, 0.62, 0]}>
        <mesh>
          <boxGeometry args={[1.64, 0.32, 1.64]} />
          <meshStandardMaterial
            color="#e9d5ff"
            roughness={0.25}
            metalness={0.1}
            emissive="#a855f7"
            emissiveIntensity={0.18}
          />
        </mesh>
        {/* Lid Ribbon */}
        <mesh>
          <boxGeometry args={[1.66, 0.34, 0.29]} />
          <meshStandardMaterial color="#fde047" roughness={0.22} metalness={0.35} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.29, 0.34, 1.66]} />
          <meshStandardMaterial color="#fde047" roughness={0.22} metalness={0.35} />
        </mesh>

        {/* Bow Loops */}
        <mesh position={[-0.24, 0.28, 0]} rotation={[0, 0, 0.45]}>
          <torusGeometry args={[0.22, 0.065, 10, 24]} />
          <meshStandardMaterial color="#fde047" roughness={0.2} metalness={0.35} />
        </mesh>
        <mesh position={[0.24, 0.28, 0]} rotation={[0, 0, -0.45]}>
          <torusGeometry args={[0.22, 0.065, 10, 24]} />
          <meshStandardMaterial color="#fde047" roughness={0.2} metalness={0.35} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <sphereGeometry args={[0.11, 12, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.2} metalness={0.4} />
        </mesh>
      </group>

      {/* Burst particles on open */}
      <BurstSparkles active={isOpening} />
    </group>
  );
}
