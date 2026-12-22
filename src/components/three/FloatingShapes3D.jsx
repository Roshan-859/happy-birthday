import React, { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { soundEngine } from '../../utils/soundEngine';

function createHeartShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.12);
  s.bezierCurveTo(0, 0.22, -0.18, 0.22, -0.18, 0.08);
  s.bezierCurveTo(-0.18, -0.05, 0, -0.14, 0, -0.22);
  s.bezierCurveTo(0, -0.14, 0.18, -0.05, 0.18, 0.08);
  s.bezierCurveTo(0.18, 0.22, 0, 0.22, 0, 0.12);
  return s;
}

function createStarShape(outerR = 0.22, innerR = 0.1) {
  const shape = new THREE.Shape();
  const points = 5;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function FloatingHeart({ position, color, speed, scale }) {
  const ref = useRef();
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createHeartShape(), {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    g.center();
    return g;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.sin(t * speed + position[0]) * 0.35;
    ref.current.rotation.y = t * 0.5 * speed;
    ref.current.rotation.z = Math.sin(t * 0.8 + position[0]) * 0.15;
  });

  return (
    <mesh ref={ref} geometry={geo} position={position} scale={scale}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.35}
        roughness={0.25}
        metalness={0.1}
      />
    </mesh>
  );
}

function FloatingFlower({ position, petalColor, speed, scale }) {
  const ref = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    ref.current.position.y = position[1] + Math.cos(t * speed + position[0]) * 0.3;
    ref.current.rotation.z = t * 0.35 * speed;
    ref.current.rotation.x = Math.sin(t * 0.6 + position[1]) * 0.25;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      {[0, 1, 2, 3, 4].map((idx) => {
        const angle = (idx * Math.PI * 2) / 5;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.13, Math.sin(angle) * 0.13, 0]}
            rotation={[0, 0, angle]}
          >
            <sphereGeometry args={[0.09, 10, 10]} />
            <meshStandardMaterial
              color={petalColor}
              emissive={petalColor}
              emissiveIntensity={0.25}
              roughness={0.3}
            />
          </mesh>
        );
      })}
      <mesh>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshStandardMaterial
          color="#fde047"
          emissive="#facc15"
          emissiveIntensity={0.5}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function InteractiveStar({ position, speed, onStarTap }) {
  const ref = useRef();
  const [boost, setBoost] = useState(0);

  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(createStarShape(0.2, 0.09), {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    g.center();
    return g;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    if (boost > 0) {
      setBoost((b) => Math.max(0, b - delta * 2.2));
    }
    const pulse = 1 + Math.sin(t * 2.2 * speed + position[0]) * 0.15 + boost * 0.65;
    ref.current.scale.setScalar(pulse);
    ref.current.rotation.z = t * (0.4 + boost * 3.5);
    ref.current.rotation.y = Math.sin(t * speed) * 0.4;
  });

  const handleTap = (e) => {
    e.stopPropagation();
    setBoost(1);
    soundEngine.playSparkle();
    if (onStarTap) onStarTap();
  };

  return (
    <mesh
      ref={ref}
      geometry={geo}
      position={position}
      onClick={handleTap}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <meshStandardMaterial
        color="#fef08a"
        emissive="#facc15"
        emissiveIntensity={0.85 + boost * 1.1}
        roughness={0.15}
        metalness={0.2}
      />
    </mesh>
  );
}

export function FloatingShapes3D({ onStarTap }) {
  const hearts = useMemo(
    () => [
      { position: [-3.2, 1.8, -2.5], color: '#f472b6', speed: 0.9, scale: 0.85 },
      { position: [3.1, -1.3, -2.2], color: '#c084fc', speed: 1.1, scale: 0.75 },
      { position: [-2.4, -2.1, -3.0], color: '#fb7185', speed: 0.8, scale: 0.7 },
      { position: [2.7, 2.3, -2.8], color: '#f9a8d4', speed: 1.0, scale: 0.8 },
    ],
    []
  );

  const flowers = useMemo(
    () => [
      { position: [-3.6, -0.3, -2.6], petalColor: '#fbcfe8', speed: 0.85, scale: 1.05 },
      { position: [3.5, 0.7, -2.4], petalColor: '#e9d5ff', speed: 0.95, scale: 1.1 },
      { position: [0.4, 2.9, -3.2], petalColor: '#f9a8d4', speed: 0.75, scale: 0.95 },
      { position: [-1.1, -2.7, -2.9], petalColor: '#ddd6fe', speed: 1.05, scale: 0.9 },
    ],
    []
  );

  const stars = useMemo(
    () => [
      { position: [-2.1, 2.4, -1.5], speed: 1.0 },
      { position: [2.2, 1.9, -1.4], speed: 1.2 },
      { position: [-2.7, -1.2, -1.6], speed: 0.9 },
      { position: [2.5, -2.0, -1.5], speed: 1.1 },
      { position: [0.0, 2.8, -2.0], speed: 0.85 },
    ],
    []
  );

  return (
    <group>
      {hearts.map((h, i) => (
        <FloatingHeart key={`heart-${i}`} {...h} />
      ))}
      {flowers.map((f, i) => (
        <FloatingFlower key={`flower-${i}`} {...f} />
      ))}
      {stars.map((s, i) => (
        <InteractiveStar key={`star-${i}`} {...s} onStarTap={onStarTap} />
      ))}
    </group>
  );
}
