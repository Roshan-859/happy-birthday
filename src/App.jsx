import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AmbientMagicCanvas } from './components/three/AmbientMagicCanvas';
import { OpeningScreen } from './components/OpeningScreen';
import { CelebrationSection } from './components/CelebrationSection';
import { MemoryGallery } from './components/MemoryGallery';
import { SpecialMessageSection } from './components/SpecialMessageSection';
import { FinalSurprise } from './components/FinalSurprise';
import { MusicToggle } from './components/MusicToggle';
import { soundEngine } from './utils/soundEngine';

export default function App() {
  const [opened, setOpened] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [burstMode, setBurstMode] = useState(false);
  const [starWishToast, setStarWishToast] = useState(false);

  const handleReveal = () => {
    setOpened(true);
    setMusicOn(soundEngine.isMusicPlaying);
    setBurstMode(true);
    setTimeout(() => setBurstMode(false), 2600);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleMusic = () => {
    const next = soundEngine.toggleMusic();
    setMusicOn(next);
  };

  const handleStarTap = () => {
    setStarWishToast(true);
    setTimeout(() => setStarWishToast(false), 1800);
  };

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Persistent 3D Ambient World: Butterflies, Flowers, Hearts, Interactive Stars & Particles */}
      <AmbientMagicCanvas burstMode={burstMode} onStarTap={handleStarTap} />

      {/* Music On / Off Floating Control */}
      <MusicToggle isPlaying={musicOn} onToggle={handleToggleMusic} />

      {/* Subtle Star-Tap Toast */}
      <AnimatePresence>
        {starWishToast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-none fixed top-16 right-4 z-40 px-3.5 py-1.5 rounded-full glass-dream text-xs font-bold text-purple-800 shadow-md"
          >
            ✨ Starlight Wish Sparkled!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Experience */}
      <AnimatePresence mode="wait">
        {!opened ? (
          <OpeningScreen key="opening" onReveal={handleReveal} />
        ) : (
          <motion.main
            key="celebration-world"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
            className="relative z-10 w-full pointer-events-none"
          >
            <CelebrationSection />
            <MemoryGallery />
            <SpecialMessageSection />
            <FinalSurprise onReplay={handleReplay} />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
