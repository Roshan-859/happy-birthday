import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export function SpecialMessageSection() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    if (!isOpen) {
      soundEngine.playEnvelopeOpen();
    } else {
      soundEngine.playPop();
    }
    setIsOpen((prev) => !prev);
  };

  return (
    <section
      id="message"
      className="relative z-10 w-full max-w-3xl mx-auto px-5 py-16 sm:py-24 flex flex-col items-center text-center pointer-events-none"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="pointer-events-auto mb-10"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-dream text-xs font-bold text-purple-700 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          A Little Note For You
        </span>
        <h2 className="font-handwriting text-3xl sm:text-5xl text-purple-900 text-glow-pink">
          Special Birthday Letter 💌
        </h2>
        <p className="mt-2 text-sm sm:text-base text-purple-800/85">
          {isOpen ? 'Tap the envelope to tuck it back in' : 'Tap the glowing envelope to open your message'}
        </p>
      </motion.div>

      {/* Interactive Animated Envelope */}
      <div className="pointer-events-auto relative w-full max-w-md perspective-1000">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={handleToggle}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
              exit={{ opacity: 0, scale: 0.94, rotateX: 25 }}
              transition={{
                y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                duration: 0.4,
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="relative w-full h-56 sm:h-64 rounded-2xl bg-gradient-to-br from-pink-200 via-rose-100 to-purple-200 shadow-[0_20px_50px_-10px_rgba(236,72,153,0.42)] border-2 border-white/80 overflow-hidden cursor-pointer group"
              aria-label="Open birthday envelope"
            >
              {/* Envelope Top Flap */}
              <div
                className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-pink-300/90 to-purple-200/90 origin-top transition-transform duration-500 group-hover:scale-y-95"
                style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
              />
              {/* Envelope Side Folds */}
              <div
                className="absolute inset-0 bg-pink-100/70"
                style={{ clipPath: 'polygon(0 0, 50% 52%, 0 100%)' }}
              />
              <div
                className="absolute inset-0 bg-purple-100/70"
                style={{ clipPath: 'polygon(100% 0, 50% 52%, 100% 100%)' }}
              />

              {/* Wax Seal */}
              <div className="relative z-10 mx-auto mt-16 w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-white flex items-center justify-center shadow-[0_0_25px_rgba(244,114,182,0.75)] border-2 border-yellow-200 group-hover:scale-110 transition-transform">
                <MailOpen className="w-7 h-7" />
              </div>

              <p className="relative z-10 mt-4 font-script text-2xl text-purple-900">
                For Nambihashree ✨
              </p>
            </motion.button>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 36, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              onClick={handleToggle}
              className="relative w-full rounded-3xl glass-dream p-6 sm:p-9 text-left shadow-[0_24px_60px_-12px_rgba(168,85,247,0.38)] border-2 border-white/90 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">🎀</span>
                <span className="text-xs font-bold uppercase tracking-widest text-pink-500 bg-pink-100/80 px-3 py-1 rounded-full">
                  Happy Birthday
                </span>
                <span className="text-2xl">🦋</span>
              </div>

              <p className="font-script text-2xl sm:text-[27px] text-purple-950 leading-relaxed sm:leading-loose">
                “Some people make ordinary days feel a little more special. Today is all about celebrating you. Keep smiling, keep shining, and may your coming year be filled with happiness, beautiful memories and endless opportunities. Happy Birthday, Nambihashree! 🎂”
              </p>

              <div className="mt-6 pt-4 border-t border-purple-200/60 flex items-center justify-between text-xs font-semibold text-purple-600">
                <span>✨ Tap letter to fold</span>
                <span>🌸 Wishing you joy</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
