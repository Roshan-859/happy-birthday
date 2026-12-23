import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export function HerSpecialMoment() {
  return (
    <section className="relative z-10 px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="grid items-center gap-8 md:grid-cols-[1fr_0.9fr] md:gap-12"
        >
          <div className="relative mx-auto w-full max-w-[430px]">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-pink-300/50 via-purple-300/40 to-amber-200/50 blur-2xl" />
            <div className="relative rotate-[-2deg] rounded-[1.7rem] border border-white/70 bg-white/75 p-3 shadow-[0_25px_70px_rgba(91,48,115,0.22)] backdrop-blur-sm">
              <div className="overflow-hidden rounded-[1.25rem]">
                <img
                  src="/images/nambihashree-special.jpg"
                  alt="A special birthday portrait of Nambihashree"
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-3 text-sm text-purple-800/80">
                <span className="font-medium">A little moment to keep ✨</span>
                <span aria-hidden="true">🎀</span>
              </div>
            </div>
            <span className="absolute -right-3 -top-5 text-4xl drop-shadow-md">🦋</span>
            <span className="absolute -bottom-5 -left-4 text-3xl drop-shadow-md">✨</span>
          </div>

          <div className="text-center md:text-left">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-4 py-2 text-xs font-semibold tracking-wide text-purple-800 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-pink-500" />
              A SPECIAL LITTLE CORNER
            </span>
            <h2 className="font-handwriting text-4xl leading-tight text-purple-900 sm:text-5xl md:text-6xl">
              A page just for your smile
            </h2>
            <p className="mx-auto mt-5 max-w-md text-base leading-8 text-purple-800/85 sm:text-lg md:mx-0">
              Some moments deserve their own little frame. Here’s one to make this birthday page even more special.
            </p>
            <div className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-purple-700/80 md:justify-start">
              <span>🌷</span><span>Keep shining, Nambihashree</span><span>🌷</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
