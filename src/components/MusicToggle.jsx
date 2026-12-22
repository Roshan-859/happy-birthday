import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export function MusicToggle({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      aria-label={isPlaying ? 'Turn music off' : 'Turn music on'}
      className="fixed top-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass-dream text-purple-900 font-bold text-xs sm:text-sm shadow-lg cursor-pointer"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 text-pink-500 animate-pulse" />
          <span>Music On</span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-purple-500" />
          <span>Music Off</span>
        </>
      )}
    </motion.button>
  );
}
