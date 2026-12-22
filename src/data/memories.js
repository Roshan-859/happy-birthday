// Easy-to-replace memory gallery items!
// To use your own photos, place them in `/public/photos/` (e.g. `/photos/pic1.jpg`)
// and replace the `image` value below with `'/photos/pic1.jpg'`.

function makeDreamyIllustration({ bg1, bg2, accent, motif, emoji }) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}" />
          <stop offset="100%" stop-color="${bg2}" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#g)" />
      <circle cx="200" cy="180" r="145" fill="url(#glow)" />
      <circle cx="75" cy="85" r="5" fill="#fff" opacity="0.85" />
      <circle cx="320" cy="95" r="7" fill="#fff" opacity="0.75" />
      <circle cx="95" cy="300" r="6" fill="#fff" opacity="0.75" />
      <circle cx="310" cy="295" r="4" fill="#fff" opacity="0.9" />
      <circle cx="255" cy="68" r="3.5" fill="#fef08a" opacity="0.95" />
      <circle cx="135" cy="110" r="3.5" fill="#fef08a" opacity="0.95" />
      <text x="200" y="210" font-size="112" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <text x="200" y="338" font-family="Georgia, serif" font-style="italic" font-size="22" fill="#581c87" opacity="0.75" text-anchor="middle">${motif}</text>
    </svg>
  `.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const INITIAL_MEMORIES = [
  {
    id: 'mem-1',
    title: 'Butterfly Wishes',
    caption: 'Chasing little moments of magic ✨',
    date: 'Chapter 01',
    tilt: -3.5,
    tapeColor: 'bg-pink-200/80',
    sticker: '🦋',
    image: makeDreamyIllustration({
      bg1: '#fbcfe8',
      bg2: '#ddd6fe',
      accent: '#f472b6',
      motif: 'Dreamy Flutter',
      emoji: '🦋',
    }),
  },
  {
    id: 'mem-2',
    title: 'Sweetest Smiles',
    caption: 'Brightening every ordinary day 🌸',
    date: 'Chapter 02',
    tilt: 2.8,
    tapeColor: 'bg-purple-200/80',
    sticker: '🌸',
    image: makeDreamyIllustration({
      bg1: '#fde68a',
      bg2: '#fbcfe8',
      accent: '#fb7185',
      motif: 'Blossom Glow',
      emoji: '🌸',
    }),
  },
  {
    id: 'mem-3',
    title: 'Starlight Dreams',
    caption: 'May your year sparkle endlessly 🌟',
    date: 'Chapter 03',
    tilt: -2.2,
    tapeColor: 'bg-amber-200/80',
    sticker: '⭐',
    image: makeDreamyIllustration({
      bg1: '#e9d5ff',
      bg2: '#c4b5fd',
      accent: '#a855f7',
      motif: 'Starry Skies',
      emoji: '🌟',
    }),
  },
  {
    id: 'mem-4',
    title: 'Birthday Magic',
    caption: 'Make the biggest, happiest wish! 🎂',
    date: 'Chapter 04',
    tilt: 3.4,
    tapeColor: 'bg-rose-200/80',
    sticker: '🎂',
    image: makeDreamyIllustration({
      bg1: '#fecdd3',
      bg2: '#f5d0fe',
      accent: '#ec4899',
      motif: 'Sweet Celebration',
      emoji: '🎂',
    }),
  },
  {
    id: 'mem-5',
    title: 'Lavender Skies',
    caption: 'Peace, joy, and pastel sunsets 🌷',
    date: 'Chapter 05',
    tilt: -2.9,
    tapeColor: 'bg-fuchsia-200/80',
    sticker: '🌷',
    image: makeDreamyIllustration({
      bg1: '#f3e8ff',
      bg2: '#fbcfe8',
      accent: '#c084fc',
      motif: 'Pastel Horizon',
      emoji: '🌷',
    }),
  },
  {
    id: 'mem-6',
    title: 'Moonlit Joy',
    caption: 'Keep shining bright, Nambihashree 🌙',
    date: 'Chapter 06',
    tilt: 2.1,
    tapeColor: 'bg-indigo-200/80',
    sticker: '🌙',
    image: makeDreamyIllustration({
      bg1: '#ddd6fe',
      bg2: '#bae6fd',
      accent: '#818cf8',
      motif: 'Silver Moon',
      emoji: '🌙',
    }),
  },
];
