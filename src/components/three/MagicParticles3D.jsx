import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Soft glowing bokeh particles floating gently in pastel space
export function MagicParticles3D({ count = 90, burst = false }) {
  const pointsRef = useRef();

  const { positions, colors, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    const palette = [
      new THREE.Color('#f9a8d4'), // pastel pink
      new THREE.Color('#e9d5ff'), // lavender
      new THREE.Color('#fde68a'), // warm star gold
      new THREE.Color('#c084fc'), // soft purple
      new THREE.Color('#ffffff'), // pearl white
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;

      spd[i] = 0.35 + Math.random() * 0.75;
    }

    return { positions: pos, colors: col, speeds: spd };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const speed = speeds[i] * (burst ? 2.4 : 1);
      posAttr.array[idx + 1] += delta * 0.25 * speed;
      posAttr.array[idx] += Math.sin(t * speed + i) * delta * 0.14;

      if (posAttr.array[idx + 1] > 5.5) {
        posAttr.array[idx + 1] = -5.5;
      }
    }
    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y = Math.sin(t * 0.08) * 0.08;
  });

  return (
    <points ref={pointsRef}>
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
        size={0.14}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
