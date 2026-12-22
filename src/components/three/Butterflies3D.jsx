import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function createWingShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.25, 0.35, 0.55, 0.32, 0.52, 0.06);
  shape.bezierCurveTo(0.5, -0.08, 0.25, -0.05, 0.08, -0.06);
  shape.bezierCurveTo(0.32, -0.14, 0.38, -0.34, 0.2, -0.38);
  shape.bezierCurveTo(0.06, -0.4, 0.02, -0.18, 0, -0.06);
  shape.closePath();
  return shape;
}

function SingleButterfly({
  color,
  accent,
  offset,
  speed,
  scale,
  pointerRef,
  burstMode,
}) {
  const groupRef = useRef();
  const leftWingRef = useRef();
  const rightWingRef = useRef();

  const wingGeo = useMemo(() => new THREE.ShapeGeometry(createWingShape()), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    // Wing flap animation
    const flapSpeed = burstMode ? 16 : 9.5 * speed;
    const flap = Math.sin(t * flapSpeed + offset[0]) * 0.85;
    if (leftWingRef.current && rightWingRef.current) {
      leftWingRef.current.rotation.y = flap;
      rightWingRef.current.rotation.y = -flap;
    }

    // Target follows pointer/touch smoothly with organic wander
    const px = pointerRef.current.x * 3.8;
    const py = pointerRef.current.y * 2.4;

    const targetX =
      px + Math.sin(t * 0.65 * speed + offset[0]) * 2.2 + (burstMode ? Math.cos(offset[0]) * 3 : 0);
    const targetY =
      py + Math.cos(t * 0.85 * speed + offset[1]) * 1.4 + (burstMode ? 1.5 : 0);
    const targetZ = offset[2] + Math.sin(t * 0.5 + offset[0]) * 0.8;

    const lerpRate = Math.min(1, delta * (burstMode ? 3.2 : 1.6));
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      targetX,
      lerpRate
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      lerpRate
    );
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      lerpRate
    );

    // Gentle banking in flight direction
    groupRef.current.rotation.z = Math.sin(t * speed + offset[0]) * 0.28;
    groupRef.current.rotation.x = 0.35 + Math.cos(t * 0.8 + offset[1]) * 0.15;
    groupRef.current.rotation.y = Math.sin(t * 0.5 + offset[2]) * 0.4;
  });

  return (
    <group ref={groupRef} position={offset} scale={scale}>
      {/* Body */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <capsuleGeometry args={[0.028, 0.24, 4, 8]} />
        <meshStandardMaterial color="#581c87" roughness={0.4} />
      </mesh>
      {/* Left Wing */}
      <mesh ref={leftWingRef} geometry={wingGeo} position={[0.01, 0, 0]}>
        <meshStandardMaterial
          color={color}
          emissive={accent}
          emissiveIntensity={0.45}
          side={THREE.DoubleSide}
          transparent
          opacity={0.92}
          roughness={0.3}
        />
      </mesh>
      {/* Right Wing */}
      <mesh
        ref={rightWingRef}
        geometry={wingGeo}
        position={[-0.01, 0, 0]}
        scale={[-1, 1, 1]}
      >
        <meshStandardMaterial
          color={color}
          emissive={accent}
          emissiveIntensity={0.45}
          side={THREE.DoubleSide}
          transparent
          opacity={0.92}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export function Butterflies3D({ count = 7, pointerRef, burstMode = false }) {
  const { viewport } = useThree();
  const isMobile = viewport.width < 6;

  const butterflies = useMemo(() => {
    const colors = [
      { color: '#f9a8d4', accent: '#ec4899' },
      { color: '#e9d5ff', accent: '#a855f7' },
      { color: '#fbcfe8', accent: '#f472b6' },
      { color: '#ddd6fe', accent: '#8b5cf6' },
      { color: '#fde68a', accent: '#f59e0b' },
    ];
    return Array.from({ length: count }).map((_, i) => {
      const c = colors[i % colors.length];
      return {
        id: i,
        color: c.color,
        accent: c.accent,
        offset: [
          (Math.random() - 0.5) * (isMobile ? 4 : 7),
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 2.5 - 0.5,
        ],
        speed: 0.75 + Math.random() * 0.55,
        scale: (isMobile ? 0.42 : 0.52) + Math.random() * 0.25,
      };
    });
  }, [count, isMobile]);

  return (
    <group>
      {butterflies.map((b) => (
        <SingleButterfly
          key={b.id}
          {...b}
          pointerRef={pointerRef}
          burstMode={burstMode}
        />
      ))}
    </group>
  );
}
