import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Layered, softly drifting dust and bokeh for a more natural atmosphere.
export function MagicParticles3D({ count = 150, burst = false }) {
  const pointsRef = useRef();

  const { positions, colors, speeds, phases, drift } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    const phase = new Float32Array(count);
    const sway = new Float32Array(count);

    const palette = [
      new THREE.Color('#f9a8d4'),
      new THREE.Color('#e9d5ff'),
      new THREE.Color('#fde68a'),
      new THREE.Color('#c084fc'),
      new THREE.Color('#ffffff'),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = -4 + Math.random() * 7;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
      spd[i] = 0.12 + Math.random() * 0.38;
      phase[i] = Math.random() * Math.PI * 2;
      sway[i] = 0.04 + Math.random() * 0.12;
    }

    return { positions: pos, colors: col, speeds: spd, phases: phase, drift: sway };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const speed = speeds[i] * (burst ? 3.2 : 1);
      posAttr.array[idx + 1] += delta * speed;
      posAttr.array[idx] += Math.sin(t * 0.32 + phases[i]) * delta * drift[i];

      if (posAttr.array[idx + 1] > 5.8) {
        posAttr.array[idx + 1] = -5.8;
        posAttr.array[idx] = (Math.random() - 0.5) * 15;
      }
    }

    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y = Math.sin(t * 0.07) * 0.035;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.075}
        vertexColors
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
