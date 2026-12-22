import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Sparkles } from 'lucide-react';
import { INITIAL_MEMORIES } from '../data/memories';
import { soundEngine } from '../utils/soundEngine';

function PolaroidCard({ memory, index, onSelect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 14, ry: x * 14 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.1 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      onClick={() => {
        soundEngine.playSparkle();
        onSelect(memory);
      }}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(${memory.tilt}deg)`,
        transition: 'transform 0.22s ease-out',
      }}
      className="pointer-events-auto relative bg-white/95 p-3 pb-5 rounded-xl shadow-[0_14px_34px_-8px_rgba(147,51,234,0.28)] hover:shadow-[0_20px_42px_-6px_rgba(236,72,153,0.38)] cursor-pointer select-none border border-pink-100"
    >
      {/* Washi tape */}
      <div
        className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 ${memory.tapeColor} backdrop-blur-sm rounded-sm shadow-sm -rotate-2`}
      />

      {/* Sticker badge */}
      <span className="absolute -top-2 -right-2 text-2xl drop-shadow-sm animate-float-slow">
        {memory.sticker}
      </span>

      {/* Photo Frame */}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-pink-50">
        <img
          src={memory.image}
          alt={memory.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Handwritten Caption */}
      <div className="mt-3 px-1 text-center">
        <p className="font-script text-xl sm:text-2xl text-purple-900 leading-snug">
          {memory.caption}
        </p>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-pink-400">
          {memory.date}
        </p>
      </div>
    </motion.div>
  );
}

export function MemoryGallery() {
  const [memories, setMemories] = useState(INITIAL_MEMORIES);
  const [selected, setSelected] = useState(null);
  const fileInputRef = useRef(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file || !selected) return;
    const objectUrl = URL.createObjectURL(file);
    setMemories((prev) =>
      prev.map((m) => (m.id === selected.id ? { ...m, image: objectUrl } : m))
    );
    setSelected((prev) => (prev ? { ...prev, image: objectUrl } : null));
    soundEngine.playSparkle();
  };

  return (
    <section
      id="gallery"
      className="relative z-10 w-full max-w-5xl mx-auto px-5 py-16 sm:py-24 pointer-events-none"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="pointer-events-auto text-center mb-12"
      >
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-dream text-xs font-bold text-purple-700 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" />
          Scrapbook of Smiles
        </span>
        <h2 className="font-handwriting text-3xl sm:text-5xl text-purple-900 text-glow-pink">
          Memory Gallery 📸
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-purple-800/85 max-w-md mx-auto">
          Tap any Polaroid to view it up close — you can even swap in your own favorite photos!
        </p>
      </motion.div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 px-2">
        {memories.map((mem, idx) => (
          <PolaroidCard
            key={mem.id}
            memory={mem}
            index={idx}
            onSelect={setSelected}
          />
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="pointer-events-auto fixed inset-0 z-50 bg-purple-950/55 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.88, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 15, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm bg-white rounded-2xl p-4 pb-6 shadow-2xl border-2 border-pink-100"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-pink-500 text-white flex items-center justify-center shadow-lg hover:bg-pink-600 transition cursor-pointer"
                aria-label="Close memory"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square w-full overflow-hidden rounded-xl bg-pink-50">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 text-center">
                <p className="font-script text-2xl text-purple-900">
                  {selected.caption}
                </p>
                <p className="text-xs text-pink-500 font-semibold mt-1">
                  {selected.title} • {selected.date}
                </p>
              </div>

              <div className="mt-4 flex justify-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-purple-100 hover:bg-purple-200 text-purple-800 text-xs font-bold transition cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  Replace with Your Photo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
