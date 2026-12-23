import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Gift, Sparkles, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const WISHES = [
  'May every new day bring a reason to smile. 🌸',
  'May your biggest dreams find their way to you. ✨',
  'May this year be full of kind people and happy surprises. 🦋',
  'Keep being wonderfully curious and confidently you. 💜',
  'May your efforts turn into achievements you feel proud of. 🌟',
  'Here is to peaceful days, exciting adventures and sweet memories. 🎀',
  'May you always find magic in the little things. 🌷',
];

const QUESTIONS = [
  {
    question: 'Pick the perfect birthday-day mood:',
    options: ['Cake, music & fun 🎂', 'A peaceful day 🌷', 'A surprise adventure 🦋'],
    answer: 0,
    result: 'A celebration full of colour, cake and happy moments!',
  },
  {
    question: 'Choose a little bit of magic:',
    options: ['A sky full of stars ✨', 'A garden of flowers 🌸', 'A room full of butterflies 🦋'],
    answer: 0,
    result: 'May your year sparkle with wonderful possibilities!',
  },
  {
    question: 'What should the year ahead bring?',
    options: ['New achievements 🏆', 'Beautiful memories 📸', 'All of these! 💜'],
    answer: 2,
    result: 'Absolutely — a year filled with growth, joy and unforgettable moments!',
  },
];

export function WishJarAndQuiz() {
  const [wishIndex, setWishIndex] = useState(-1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const revealWish = () => {
    soundEngine.playSparkle();
    setWishIndex((current) => {
      if (WISHES.length === 1) return 0;
      let next = Math.floor(Math.random() * WISHES.length);
      while (next === current) next = Math.floor(Math.random() * WISHES.length);
      return next;
    });
  };

  const chooseAnswer = (answerIndex) => {
    soundEngine.playPop();
    const nextAnswers = [...answers, answerIndex];
    setAnswers(nextAnswers);
    if (questionIndex === QUESTIONS.length - 1) {
      setFinished(true);
      soundEngine.playWish();
    } else {
      setQuestionIndex((current) => current + 1);
    }
  };

  const resetQuiz = () => {
    setAnswers([]);
    setQuestionIndex(0);
    setFinished(false);
  };

  const score = answers.reduce((total, answer, index) => total + (answer === QUESTIONS[index].answer ? 1 : 0), 0);

  return (
    <section id="birthday-fun" className="relative z-10 w-full max-w-5xl mx-auto px-5 py-16 sm:py-24 pointer-events-none">
      <div className="pointer-events-auto text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-dream text-xs font-bold text-purple-700 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-pink-500" /> A Little Extra Magic
        </span>
        <h2 className="font-handwriting text-3xl sm:text-5xl text-purple-900 text-glow-pink">The Birthday Fun Corner 🎀</h2>
        <p className="mt-2 text-sm sm:text-base text-purple-800/85">A tiny jar of wishes and a just-for-fun birthday quiz.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="pointer-events-auto glass-dream rounded-3xl p-6 sm:p-8 text-center flex flex-col items-center justify-center min-h-[310px]">
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-7xl sm:text-8xl drop-shadow-lg mb-4"
          >🏺</motion.div>
          <h3 className="font-handwriting text-2xl sm:text-3xl text-purple-900">The Wishing Jar</h3>
          <p className="text-sm text-purple-800/80 mt-2 max-w-xs">Open the jar and let a little birthday wish find you.</p>
          <AnimatePresence mode="wait">
            {wishIndex >= 0 && (
              <motion.p key={wishIndex} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} className="mt-5 min-h-[56px] max-w-sm font-script text-xl sm:text-2xl text-pink-700">
                “{WISHES[wishIndex]}”
              </motion.p>
            )}
          </AnimatePresence>
          <button type="button" onClick={revealWish} className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 px-5 py-3 text-sm font-bold text-white shadow-lg hover:scale-105 transition">
            <Gift className="w-4 h-4" /> {wishIndex < 0 ? 'Open a wish' : 'Another wish'}
          </button>
        </div>

        <div className="pointer-events-auto glass-dream rounded-3xl p-6 sm:p-8 min-h-[310px] flex flex-col">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-500">Birthday mini quiz</span>
            <span className="text-xs font-bold text-purple-600">{finished ? 'Complete ✨' : `Question ${questionIndex + 1} / ${QUESTIONS.length}`}</span>
          </div>
          <div className="h-2 rounded-full bg-purple-100 mt-3 overflow-hidden">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-500" animate={{ width: `${finished ? 100 : ((questionIndex + 1) / QUESTIONS.length) * 100}%` }} />
          </div>
          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div key={questionIndex} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} className="flex-1">
                <h3 className="font-handwriting text-2xl text-purple-900 mt-7 mb-5">{QUESTIONS[questionIndex].question}</h3>
                <div className="grid gap-3">
                  {QUESTIONS[questionIndex].options.map((option, index) => (
                    <button key={option} type="button" onClick={() => chooseAnswer(index)} className="w-full rounded-2xl border border-purple-100 bg-white/65 px-4 py-3 text-left text-sm font-semibold text-purple-800 hover:bg-pink-100 hover:border-pink-200 transition">
                      {option}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="text-5xl mb-3">🎉</div>
                <h3 className="font-handwriting text-3xl text-purple-900">You made it!</h3>
                <p className="mt-2 text-sm text-purple-800">{QUESTIONS[2].result}</p>
                <p className="mt-3 text-xs font-bold text-pink-600">Just-for-fun score: {score} / {QUESTIONS.length}</p>
                <button type="button" onClick={resetQuiz} className="mt-5 inline-flex items-center gap-2 rounded-full bg-purple-100 px-5 py-2.5 text-sm font-bold text-purple-800 hover:bg-purple-200 transition">
                  <RotateCcw className="w-4 h-4" /> Play again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
