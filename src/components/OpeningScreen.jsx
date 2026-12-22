import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import WebGLGuard from './three/WebGLGuard';
import { GiftBox3D } from './three/GiftBox3D';
import { soundEngine } from '../utils/soundEngine';

function FallbackGiftBox({ isOpening, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      animate={isOpening ? { scale: [1, 1.2, 0.9], rotate: [0, -6, 6, 0] } : { y: [0, -10, 0] }}
      transition={{ duration: isOpening ? 0.6 : 2.6, repeat: isOpening ? 0 : Infinity }}
      className="relative w-40 h-40 rounded-3xl bg-gradient-to-br from-pink-300 via-pink-400 to-purple-400 shadow-[0_0_50px_rgba(244,114,182,0.65)] flex items-center justify-center border-4 border-yellow-200 cursor-pointer"
      aria-label="Open your birthday gift box"
    >
      <div className="absolute inset-y-0 w-7 bg-yellow-200/90" />
      <div className="absolute inset-x-0 h-7 bg-yellow-200/90" />
      <span className="relative z-10 text-5xl drop-shadow">🎀</span>
    </motion.button>
  );
}

export function OpeningScreen({ onReveal }) {
  const [isOpening, setIsOpening] = useState(false);
  const [showFlyingButterflies, setShowFlyingButterflies] = useState(false);

  const handleOpenGift = () => {
    if (isOpening) return;
    setIsOpening(true);
    setShowFlyingButterflies(true);

    // Play gift open chime & start gentle music
    soundEngine.playGiftOpen();
    soundEngine.startMusic();

    // Pastel confetti burst
    confetti({
      particleCount: 85,
      spread: 85,
      origin: { y: 0.55 },
      colors: ['#f9a8d4', '#e9d5ff', '#fde047', '#c084fc', '#ffffff'],
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.65 },
        colors: ['#f472b6', '#c084fc', '#fef08a'],
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.65 },
        colors: ['#f472b6', '#c084fc', '#fef08a'],
      });
    }, 280);

    setTimeout(() => {
      onReveal();
    }, 1650);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.85 }}
      className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-10 text-center overflow-hidden"
    >
      {/* Dreamy glowing aura behind the scene */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full bg-gradient-to-tr from-pink-300/45 via-purple-300/40 to-amber-200/35 blur-3xl animate-pulse-glow" />

      {/* Greeting Header */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="relative z-10 max-w-xl"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-dream text-xs sm:text-sm font-semibold text-purple-800 mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          A Magical Birthday Surprise
        </span>

        <h1 className="font-handwriting text-4xl sm:text-6xl md:text-7xl text-purple-900 text-glow-pink leading-tight">
          Hey Nambihashree! 🎀
        </h1>

        <p className="mt-4 text-base sm:text-xl text-purple-800/90 font-medium max-w-md mx-auto leading-relaxed">
          Someone has created a little magical surprise just for you...
        </p>
      </motion.div>

      {/* 3D Interactive Gift Box */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.85, delay: 0.35 }}
        className="relative z-10 w-full max-w-[340px] h-[270px] sm:h-[320px] my-3 flex items-center justify-center"
      >
        <WebGLGuard fallback={<FallbackGiftBox isOpening={isOpening} onOpen={handleOpenGift} />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.1, 4.2], fov: 44 }}
            gl={{ alpha: true, antialias: true }}
          >
            <ambientLight intensity={0.95} />
            <directionalLight position={[3, 5, 4]} intensity={1.1} color="#fff7ed" />
            <pointLight position={[-3, 2, 2]} intensity={0.7} color="#f472b6" />
            <GiftBox3D isOpening={isOpening} onOpen={handleOpenGift} />
          </Canvas>
        </WebGLGuard>
      </motion.div>

      {/* Tap CTA */}
      <motion.button
        type="button"
        onClick={handleOpenGift}
        disabled={isOpening}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="relative z-10 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-400 text-white font-bold text-sm sm:text-base shadow-[0_10px_30px_rgba(236,72,153,0.4)] hover:shadow-[0_12px_35px_rgba(192,132,252,0.55)] transition-all disabled:opacity-70 cursor-pointer"
      >
        {isOpening ? '✨ Opening Your Surprise... ✨' : '🎁 Tap the Gift Box to Open'}
      </motion.button>

      {/* Butterflies flying across screen on open */}
      <AnimatePresence>
        {showFlyingButterflies && (
          <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
            {Array.from({ length: 12 }).map((_, idx) => (
              <motion.div
                key={idx}
                initial={{
                  x: '50vw',
                  y: '55vh',
                  scale: 0.4,
                  opacity: 0,
                }}
                animate={{
                  x: `${(idx % 2 === 0 ? -1 : 1) * (20 + idx * 8) + 50}vw`,
                  y: `${-15 + (idx % 4) * 14}vh`,
                  scale: [0.5, 1.4, 1.1],
                  opacity: [0, 1, 0],
                  rotate: [0, idx % 2 === 0 ? -25 : 25, 0],
                }}
                transition={{
                  duration: 1.6,
                  delay: idx * 0.05,
                  ease: 'easeOut',
                }}
                className="absolute text-3xl sm:text-4xl"
              >
                🦋
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
