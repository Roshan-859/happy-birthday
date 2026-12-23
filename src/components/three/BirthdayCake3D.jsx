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
    if (lightRef.current) lightRef.current.intensity = 0.85 + Math.sin(t * 17 + position[0] * 5) * 0.22;
  });

  return (
    <group position={position} onClick={(e) => { e.stopPropagation(); onToggle?.(); }}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.043, 0.047, 0.44, 24]} />
        <meshPhysicalMaterial color="#fff8f4" roughness={0.24} clearcoat={0.35} />
      </mesh>
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.13, 24]} />
        <meshStandardMaterial color="#e879a9" roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.007, 0.007, 0.06, 8]} />
        <meshStandardMaterial color="#38231d" />
      </mesh>
      {lit && (
        <group ref={flameRef} position={[0, 0.56, 0]}>
          <mesh scale={[0.7, 1.35, 0.7]}>
            <sphereGeometry args={[0.055, 18, 18]} />
            <meshBasicMaterial color="#ff8a35" />
          </mesh>
          <mesh position={[0, -0.018, 0]} scale={[0.4, 0.92, 0.4]}>
            <sphereGeometry args={[0.045, 16, 16]} />
            <meshBasicMaterial color="#fff6c9" />
          </mesh>
          <pointLight ref={lightRef} color="#ffc66d" intensity={0.9} distance={2.8} />
        </group>
      )}
    </group>
  );
}

function PipedPearl({ position, scale = 1, color = '#fff5f5' }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow>
        <sphereGeometry args={[0.105, 18, 16]} />
        <meshPhysicalMaterial color={color} roughness={0.28} clearcoat={0.55} />
      </mesh>
      <mesh position={[0, 0.055, 0]} scale={[0.72, 0.72, 0.72]}>
        <sphereGeometry args={[0.09, 16, 14]} />
        <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.5} />
      </mesh>
    </group>
  );
}

function Strawberry({ position, rotation = 0, scale = 1 }) {
  const seeds = useMemo(() => Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return [Math.cos(a) * 0.12, (i % 3 - 1) * 0.075, Math.sin(a) * 0.12];
  }), []);

  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh position={[0, 0.03, 0]} scale={[0.78, 1.05, 0.78]} castShadow>
        <sphereGeometry args={[0.19, 24, 20]} />
        <meshPhysicalMaterial color="#d93658" roughness={0.3} clearcoat={0.45} />
      </mesh>
      {seeds.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshBasicMaterial color="#ffe7a3" />
        </mesh>
      ))}
      <group position={[0, 0.19, 0]}>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} rotation={[0, (i / 5) * Math.PI * 2, 0]} position={[0, 0.015, 0]}>
            <coneGeometry args={[0.055, 0.14, 5]} />
            <meshStandardMaterial color="#4f9b61" roughness={0.55} />
          </mesh>
        ))}
      </group>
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

  const decorations = useMemo(() => {
    const lowerPearls = Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      return [Math.cos(a) * 1.13, 0.085, Math.sin(a) * 1.13];
    });
    const middlePearls = Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      return [Math.cos(a) * 0.83, 0.665, Math.sin(a) * 0.83];
    });
    const sprinkles = Array.from({ length: 54 }, (_, i) => {
      const a = i * 2.39996;
      const radius = 0.22 + (i % 7) * 0.115;
      return {
        position: [Math.cos(a) * radius, 1.075 + (i % 3) * 0.006, Math.sin(a) * radius],
        rotation: [Math.random() * 0.35, a, Math.random() * 0.35],
        color: ['#d94672', '#f4bd55', '#a78bce', '#fff4df'][i % 4],
      };
    });
    return { lowerPearls, middlePearls, sprinkles };
  }, []);

  const candlePositions = useMemo(() => [
    [0, 1.05, 0], [-0.32, 1.05, 0.2], [0.32, 1.05, 0.2],
    [-0.22, 1.05, -0.26], [0.22, 1.05, -0.26],
  ], []);

  useFrame((state) => {
    if (cakeGroupRef.current) {
      cakeGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.018 - 0.25;
    }
  });

  return (
    <>
      <color attach="background" args={['#f9eefa']} />
      <ambientLight intensity={0.62} />
      <directionalLight position={[4, 7, 5]} intensity={1.55} color="#fff4e8" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-4, 3, -3]} intensity={0.75} color="#f472b6" />
      <pointLight position={[2, 1, 3]} intensity={0.4} color="#fde68a" />

      <group ref={cakeGroupRef}>
        {/* Porcelain cake stand */}
        <mesh position={[0, -0.68, 0]} receiveShadow>
          <cylinderGeometry args={[1.48, 1.4, 0.1, 80]} />
          <meshPhysicalMaterial color="#fff8f0" roughness={0.16} metalness={0.12} clearcoat={0.9} />
        </mesh>
        <mesh position={[0, -0.82, 0]}>
          <cylinderGeometry args={[0.28, 0.48, 0.22, 48]} />
          <meshPhysicalMaterial color="#f4dcae" roughness={0.2} metalness={0.22} clearcoat={0.8} />
        </mesh>
        <mesh position={[0, -0.94, 0]}>
          <cylinderGeometry args={[0.62, 0.72, 0.08, 64]} />
          <meshPhysicalMaterial color="#fff8ef" roughness={0.16} metalness={0.12} clearcoat={0.9} />
        </mesh>

        {/* Bottom sponge tier with cream filling */}
        <mesh position={[0, -0.22, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.18, 0.68, 80]} />
          <meshPhysicalMaterial color="#e9a9b9" roughness={0.48} clearcoat={0.22} />
        </mesh>
        <mesh position={[0, -0.43, 0]}>
          <cylinderGeometry args={[1.17, 1.18, 0.075, 80]} />
          <meshPhysicalMaterial color="#fff0e8" roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.105, 0]}>
          <cylinderGeometry args={[1.17, 1.17, 0.11, 80]} />
          <meshPhysicalMaterial color="#fff4f1" roughness={0.27} clearcoat={0.35} />
        </mesh>
        {/* Soft icing drips around the lower tier */}
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const h = 0.12 + (i % 3) * 0.055;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.155, 0.015 - h / 2, Math.sin(a) * 1.155]} scale={[0.09, h, 0.09]}>
              <sphereGeometry args={[1, 18, 16]} />
              <meshPhysicalMaterial color="#fff1f0" roughness={0.27} clearcoat={0.4} />
            </mesh>
          );
        })}

        {/* Middle tier */}
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.84, 0.87, 0.58, 72]} />
          <meshPhysicalMaterial color="#c7a4df" roughness={0.4} clearcoat={0.28} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.865, 0.87, 0.065, 72]} />
          <meshPhysicalMaterial color="#fff1ed" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.665, 0]}>
          <cylinderGeometry args={[0.86, 0.86, 0.09, 72]} />
          <meshPhysicalMaterial color="#fff5f1" roughness={0.26} clearcoat={0.45} />
        </mesh>

        {/* Top tier with strawberry glaze */}
        <mesh position={[0, 0.86, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.56, 0.58, 0.42, 72]} />
          <meshPhysicalMaterial color="#f4a5b9" roughness={0.36} clearcoat={0.4} />
        </mesh>
        <mesh position={[0, 1.075, 0]}>
          <cylinderGeometry args={[0.57, 0.57, 0.055, 72]} />
          <meshPhysicalMaterial color="#fff1ed" roughness={0.23} clearcoat={0.5} />
        </mesh>
        {/* Fine chocolate-pink glaze drops */}
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const h = 0.09 + (i % 4) * 0.035;
          return (
            <mesh key={i} position={[Math.cos(a) * 0.565, 0.99 - h / 2, Math.sin(a) * 0.565]} scale={[0.055, h, 0.055]}>
              <sphereGeometry args={[1, 16, 14]} />
              <meshPhysicalMaterial color="#fff1ed" roughness={0.24} clearcoat={0.5} />
            </mesh>
          );
        })}

        {/* Piped cream rosettes */}
        {decorations.lowerPearls.map((p, i) => <PipedPearl key={`lp-${i}`} position={p} scale={0.9} />)}
        {decorations.middlePearls.map((p, i) => <PipedPearl key={`mp-${i}`} position={p} scale={0.72} color="#fff8f5" />)}

        {/* Fresh strawberries on top */}
        {Array.from({ length: 5 }, (_, i) => {
          const a = (i / 5) * Math.PI * 2 + 0.25;
          return <Strawberry key={i} position={[Math.cos(a) * 0.39, 1.12, Math.sin(a) * 0.39]} rotation={a} scale={0.72} />;
        })}

        {/* Delicate sugar pearls and sprinkles on the top */}
        {decorations.sprinkles.map((s, i) => (
          <mesh key={i} position={s.position} rotation={s.rotation}>
            <capsuleGeometry args={[0.009, 0.035, 4, 6]} />
            <meshStandardMaterial color={s.color} roughness={0.28} />
          </mesh>
        ))}

        {/* Five interactive birthday candles */}
        {candlePositions.map((pos, idx) => (
          <Candle key={idx} position={pos} lit={candlesLit[idx]} onToggle={() => onToggleCandle?.(idx)} />
        ))}
      </group>

      <FloatingBalloon position={[-2.1, 1.1, -1.2]} color="#f472b6" speed={0.72} />
      <FloatingBalloon position={[2.15, 0.9, -1.1]} color="#c084fc" speed={0.66} />
      <FloatingBalloon position={[-1.75, 1.65, -2.1]} color="#fde68a" speed={0.58} />
      <FloatingBalloon position={[1.8, 1.55, -2.2]} color="#f9a8d4" speed={0.7} />

      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 3.2} maxPolarAngle={Math.PI / 2.1} />
    </>
  );
}
