import React from 'react';
import { Volume2, VolumeX, Music2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const YOUTUBE_VIDEO_ID = 'dp0tSJW_xUs';

export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <>
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={isPlaying ? 'Close Tamil birthday song player' : 'Play Tamil birthday song'}
        aria-expanded={isPlaying}
        className="fixed top-4 right-4 z-[60] inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-dream text-purple-900 font-bold text-xs sm:text-sm shadow-lg cursor-pointer"
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-pink-500 animate-pulse" />
            <span>Song Player</span>
          </>
        ) : (
          <>
            <Music2 className="w-4 h-4 text-purple-600" />
            <span>Play Tamil Song</span>
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed top-[4.5rem] right-4 z-[60] w-[min(320px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/80 bg-white/90 p-3 shadow-[0_18px_50px_-12px_rgba(147,51,234,0.4)] backdrop-blur-xl"
          >
            <div className="mb-2 flex items-center gap-2 text-purple-900">
              <span className="text-xl">🎶</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold">Chinna Chinna Aasai</p>
                <p className="text-[11px] text-purple-600">Roja · Minmini · A. R. Rahman</p>
              </div>
            </div>
            <div className="aspect-video overflow-hidden rounded-xl bg-purple-950">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&controls=1&rel=0&modestbranding=1&playsinline=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}`}
                title="Chinna Chinna Aasai - official Tamil song"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="mt-2 text-center text-[10px] text-purple-600">Tap the player to control the song ✨</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
