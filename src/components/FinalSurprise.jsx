import React from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Sparkles } from 'lucide-react';
import WebGLGuard from './three/WebGLGuard';
import { MoonScene3D } from './three/MoonScene3D';
import { soundEngine } from '../utils/soundEngine';

const FLOATING_WISHES = [
  'Endless Happiness 🌸',
  'Brightest Smiles ✨',
  'Magical Adventures 🦋',
  'Dreams Come True 🌟',
  'Peace & Joy 💜',
];

function FallbackMoon() {
  return (
    <div className="relative w-36 h-36 rounded-full bg-gradient-to-br from-amber-100 via-yellow-200 to-amber-300 shadow-[0_0_65px_rgba(253,224,71,0.75)] animate-float-slow mx-auto" />
  );
}

export function FinalSurprise({ onReplay }) {
  const handleSendWish = () => {
    soundEngine.playWish();
    confetti({
      particleCount: 95,
      spread: 110,
      origin: { y: 0.7 },
      colors: ['#fde047', '#f9a8d4', '#e9d5ff', '#ffffff', '#c084fc'],
    });
  };

  return (
    <section
      id="finale"
      className="relative z-10 min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-16 text-center overflow-hidden bg-gradient-to-b from-transparent via-purple-900/55 to-indigo-950/90 pointer-events-none"
    >
      {/* Twinkling decorative stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute top-16 left-[14%] text-amber-200 text-xl animate-twinkle">✦</span>
        <span className="absolute top-28 right-[18%] text-pink-200 text-2xl animate-twinkle">✧</span>
        <span className="absolute bottom-32 left-[20%] text-purple-200 text-lg animate-twinkle">✦</span>
        <span className="absolute bottom-24 right-[15%] text-amber-100 text-2xl animate-twinkle">★</span>
      </div>

      {/* Glowing 3D Moon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="pointer-events-auto relative w-full max-w-[290px] h-[230px] sm:h-[260px] flex items-center justify-center"
      >
        <WebGLGuard fallback={<FallbackMoon />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 4.2], fov: 44 }}
            gl={{ alpha: true, antialias: true }}
            style={{ touchAction: 'pan-y' }}
          >
            <MoonScene3D />
          </Canvas>
        </WebGLGuard>
      </motion.div>

      {/* Animated Floating Wishes */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 max-w-xl my-4">
        {FLOATING_WISHES.map((wish, idx) => (
          <motion.span
            key={wish}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            animate={{ y: [0, -6, 0] }}
            transition={{
              y: { duration: 3 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.6, delay: idx * 0.1 },
            }}
            className="px-3.5 py-1.5 rounded-full glass-night text-xs sm:text-sm font-semibold text-pink-100 shadow-md"
          >
            {wish}
          </motion.span>
        ))}
      </div>

      {/* Final Message Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-auto max-w-lg w-full glass-night rounded-3xl p-7 sm:p-10 mt-3 text-white"
      >
        <h2 className="font-handwriting text-3xl sm:text-5xl text-amber-100 text-glow-gold leading-snug">
          Keep Smiling, Nambihashree! 🦋
        </h2>

        <p className="mt-6 font-script text-2xl sm:text-3xl text-pink-200 whitespace-pre-line leading-relaxed">
          {'With Best Wishes,\nRoshan ❤️'}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSendWish}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-400 to-purple-500 text-white font-bold text-sm shadow-[0_0_25px_rgba(244,114,182,0.55)] cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            Send a Birthday Wish ✨
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              soundEngine.playSparkle();
              onReplay();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 text-pink-100 font-semibold text-sm border border-white/25 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Replay Surprise
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
