import React, { useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import WebGLGuard from './WebGLGuard';
import { Butterflies3D } from './Butterflies3D';
import { FloatingShapes3D } from './FloatingShapes3D';
import { MagicParticles3D } from './MagicParticles3D';

function Fallback2DBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div className="absolute top-12 left-[10%] text-3xl animate-float-slow opacity-70">🦋</div>
      <div className="absolute top-1/3 right-[12%] text-2xl animate-twinkle opacity-80">✨</div>
      <div className="absolute bottom-1/4 left-[15%] text-2xl animate-float-slow opacity-70">🌸</div>
      <div className="absolute top-2/3 right-[18%] text-3xl animate-float-slow opacity-75">🦋</div>
      <div className="absolute bottom-16 right-[25%] text-xl animate-twinkle opacity-75">⭐</div>
    </div>
  );
}

export function AmbientMagicCanvas({ burstMode = false, onStarTap }) {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updatePointer = (clientX, clientY) => {
      pointerRef.current.x = (clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((clientY / window.innerHeight) * 2 - 1);
    };
    const onPointerMove = (e) => updatePointer(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches?.[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return (
    <WebGLGuard fallback={<Fallback2DBackdrop />}>
      <div className="fixed inset-0 z-0 pointer-events-auto">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.5], fov: 50 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          style={{ touchAction: 'pan-y' }}
        >
          <ambientLight intensity={0.72} color="#fff1f2" />
          <directionalLight position={[4, 6, 4]} intensity={1.15} color="#fff7ed" />
          <pointLight position={[-4, -2, 3]} intensity={0.85} color="#f472b6" />
          <pointLight position={[3, 1, -2]} intensity={0.45} color="#c4b5fd" />

          <MagicParticles3D count={150} burst={burstMode} />
          <Butterflies3D count={7} pointerRef={pointerRef} burstMode={burstMode} />
          <FloatingShapes3D onStarTap={onStarTap} />
        </Canvas>
      </div>
    </WebGLGuard>
  );
}
