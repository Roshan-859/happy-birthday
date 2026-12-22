import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Sparkles, PartyPopper } from 'lucide-react';
import WebGLGuard from './three/WebGLGuard';
import { BirthdayCake3D } from './three/BirthdayCake3D';
import { soundEngine } from '../utils/soundEngine';

function FallbackCake({ anyLit, onToggleAll }) {
  return (
    <div
      onClick={onToggleAll}
      className="flex flex-col items-center justify-center py-6 cursor-pointer select-none"
    >
      <div className="flex gap-3 mb-1">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center">
            {anyLit && (
              <span className="text-xl animate-pulse drop-shadow-[0_0_8px_#fde047]">🔥</span>
            )}
            <div className="w-2.5 h-8 bg-pink-200 border border-pink-300 rounded-t-sm" />
          </div>
        ))}
      </div>
      <div className="w-36 h-10 bg-pink-300 rounded-t-2xl border-b-4 border-white shadow-md" />
      <div className="w-48 h-12 bg-purple-200 rounded-t-xl border-b-4 border-white shadow-md" />
      <div className="w-60 h-14 bg-pink-200 rounded-t-xl border-b-4 border-amber-200 shadow-lg" />
    </div>
  );
}

export function CelebrationSection() {
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const anyLit = candlesLit.some(Boolean);

  const handleToggleCandle = (idx) => {
    soundEngine.playPop();
    setCandlesLit((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleToggleAllCandles = () => {
    const nextState = !anyLit;
    soundEngine.playPop();
    setCandlesLit([nextState, nextState, nextState, nextState, nextState]);

    if (!nextState) {
      // Celebratory confetti when blowing out all candles!
      soundEngine.playWish();
      confetti({
        particleCount: 70,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#f9a8d4', '#e9d5ff', '#fde047', '#c084fc'],
      });
    }
  };

  const handleBurstConfetti = () => {
    soundEngine.playSparkle();
    confetti({
      particleCount: 80,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#f472b6', '#c084fc', '#fde68a', '#fbcfe8', '#ffffff'],
    });
  };

  return (
    <section
      id="celebration"
      className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-14 sm:py-20 text-center pointer-events-none"
    >
      {/* Floating Title */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-auto max-w-2xl"
      >
        <p className="text-xs sm:text-sm uppercase tracking-[0.28em] font-bold text-purple-600 mb-2">
          ✨ Celebrate Today ✨
        </p>

        <h2 className="font-handwriting text-4xl sm:text-6xl md:text-7xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-600 bg-clip-text text-transparent text-glow-pink leading-tight">
          HAPPY BIRTHDAY
        </h2>
        <h3 className="font-handwriting text-3xl sm:text-5xl md:text-6xl text-purple-900 mt-1 text-glow-pink">
          NAMBIHASHREE!
        </h3>

        <p className="mt-3 text-sm sm:text-lg text-purple-800/85 max-w-md mx-auto">
          Drag to spin your 3D birthday cake, tap any candle to make a wish, or tap the stars floating around!
        </p>
      </motion.div>

      {/* 3D Birthday Cake Stage */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.85, delay: 0.15 }}
        className="pointer-events-auto relative w-full max-w-[440px] h-[330px] sm:h-[400px] my-4 rounded-3xl glass-dream overflow-hidden"
      >
        <WebGLGuard
          fallback={<FallbackCake anyLit={anyLit} onToggleAll={handleToggleAllCandles} />}
        >
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 1.5, 4.4], fov: 44 }}
            gl={{ alpha: true, antialias: true }}
            style={{ touchAction: 'pan-y' }}
          >
            <BirthdayCake3D
              candlesLit={candlesLit}
              onToggleCandle={handleToggleCandle}
            />
          </Canvas>
        </WebGLGuard>

        <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] sm:text-xs font-semibold text-purple-700/80 bg-white/65 px-3 py-1 rounded-full">
          🎂 Drag to rotate • Tap candles
        </span>
      </motion.div>

      {/* Interactive Celebration Buttons */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 mt-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleToggleAllCandles}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold text-sm shadow-lg hover:shadow-pink-300/60 transition cursor-pointer"
        >
          <Flame className="w-4 h-4" />
          {anyLit ? 'Make a Wish & Blow Candles' : 'Relight Candles ✨'}
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBurstConfetti}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full glass-dream text-purple-800 font-bold text-sm hover:bg-white/80 transition cursor-pointer"
        >
          <PartyPopper className="w-4 h-4 text-purple-600" />
          More Confetti!
        </motion.button>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#gallery"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="pointer-events-auto mt-8 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-purple-700/80 hover:text-purple-900"
      >
        <Sparkles className="w-4 h-4 text-pink-500" />
        Scroll down for memories & wishes ↓
      </motion.a>
    </section>
  );
}
