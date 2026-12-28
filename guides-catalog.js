// ===== 20 Diverse Age 18+ Learning Guides & 20 Voice Profiles =====
// Groups: All Guides (20), Female (10), Male (10).
// Every guide has a photorealistic human portrait (assets/<id>.jpg), a matching shaded SVG portrait,
// and a dedicated natural voice profile (rate, pitch, tone, preferred neural voice).

const GUIDE_GROUPS = [
  { id: 'all', label: 'All Guides (20)' },
  { id: 'female', label: 'Female (10)' },
  { id: 'male', label: 'Male (10)' },
];

const GUIDE_PROFILES = [
  // ---- 10 Female Guides (Age 18+) ----
  { id: 'maya', name: 'Maya', age: 18, gender: 'girl', group: 'female', specialty: 'Math & Science', photo: 'assets/maya.jpg',
    skin: ['#ffead6', '#f3c7a4', '#d8a27b', '#be825c'], hair: { style: 'waves', main: '#4a2c17', hi: '#8d5b3a', dk: '#231208' },
    iris: ['#7b5536', '#3a2210'], outfit: ['#f472b6', '#db2777', '#9d174d', '#fdf2f8'], accent: '#db2777',
    voice: { id: 'f-aria', label: 'Aria · Warm Mentor', prefer: 'Aria', rate: 0.94, pitch: 1.00, tone: 'Warm & clear' } },
  { id: 'emma', name: 'Emma', age: 19, gender: 'girl', group: 'female', specialty: 'Reading & Writing', photo: 'assets/emma.jpg',
    skin: ['#fff0e1', '#f7d3b5', '#dfb18f', '#c28d6b'], hair: { style: 'bob', main: '#b47c3e', hi: '#e3bd7c', dk: '#6e471c' },
    iris: ['#4b86b4', '#1d4466'], outfit: ['#a78bfa', '#7c3aed', '#4c1d95', '#f5f3ff'], accent: '#7c3aed',
    voice: { id: 'f-emma', label: 'Emma · Gentle Storyteller', prefer: 'Emma', rate: 0.92, pitch: 1.00, tone: 'Calm & expressive' } },
  { id: 'chloe', name: 'Chloe', age: 18, gender: 'girl', group: 'female', specialty: 'Languages & Travel', photo: 'assets/chloe.jpg',
    skin: ['#ffede0', '#f4cbb0', '#d9a484', '#b97e5d'], hair: { style: 'ponytail', main: '#8a3b22', hi: '#cc7450', dk: '#4a1b0d' },
    iris: ['#5b8f5e', '#244727'], outfit: ['#34d399', '#059669', '#065f46', '#ecfdf5'], accent: '#059669',
    voice: { id: 'f-ava', label: 'Ava · Bright & Upbeat', prefer: 'Ava', rate: 0.97, pitch: 1.02, tone: 'Cheerful & brisk' } },
  { id: 'sofia', name: 'Sofia', age: 20, gender: 'girl', group: 'female', specialty: 'Algebra & Analysis', photo: 'assets/sofia.jpg',
    skin: ['#fae2cc', '#ebc19d', '#cc9872', '#a8744f'], hair: { style: 'long', main: '#2c1b12', hi: '#644230', dk: '#140b06' },
    iris: ['#6e482b', '#2b180b'], outfit: ['#fb7185', '#e11d48', '#881337', '#fff1f2'], accent: '#e11d48',
    voice: { id: 'f-jenny', label: 'Jenny · Clear Tutor', prefer: 'Jenny', rate: 0.93, pitch: 0.99, tone: 'Articulate & steady' } },
  { id: 'hannah', name: 'Hannah', age: 19, gender: 'girl', group: 'female', specialty: 'Chemistry & Biology', photo: 'assets/hannah.jpg',
    skin: ['#fff3e8', '#f6d6be', '#dda98b', '#bd8366'], hair: { style: 'waves', main: '#9b6b3a', hi: '#d6a972', dk: '#583718' },
    iris: ['#5d8aa8', '#22455e'], outfit: ['#38bdf8', '#0284c7', '#0c4a6e', '#f0f9ff'], accent: '#0284c7',
    voice: { id: 'f-sonia', label: 'Sonia · Crisp Presenter', prefer: 'Sonia', rate: 0.95, pitch: 1.01, tone: 'Friendly & crisp' } },
  { id: 'amara', name: 'Amara', age: 19, gender: 'girl', group: 'female', specialty: 'Robotics & Physics', photo: 'assets/amara.jpg',
    skin: ['#a36f4d', '#825234', '#633b22', '#452614'], hair: { style: 'braids', main: '#1e1410', hi: '#463128', dk: '#0d0806' },
    iris: ['#4a2e1a', '#1c1008'], outfit: ['#fbbf24', '#d97706', '#92400e', '#fffbeb'], accent: '#d97706',
    voice: { id: 'f-libby', label: 'Libby · Confident Mentor', prefer: 'Libby', rate: 0.95, pitch: 1.00, tone: 'Poised & encouraging' } },
  { id: 'zoe', name: 'Zoe', age: 18, gender: 'girl', group: 'female', specialty: 'Astronomy & Earth', photo: 'assets/zoe.jpg',
    skin: ['#b57e58', '#915e3d', '#704428', '#4f2d18'], hair: { style: 'afro', main: '#1a110d', hi: '#402c22', dk: '#0b0705' },
    iris: ['#5c3a21', '#221308'], outfit: ['#818cf8', '#4f46e5', '#312e81', '#eef2ff'], accent: '#4f46e5',
    voice: { id: 'f-samantha', label: 'Samantha · Natural Guide', prefer: 'Samantha', rate: 0.94, pitch: 1.01, tone: 'Smooth & inviting' } },
  { id: 'nia', name: 'Nia', age: 20, gender: 'girl', group: 'female', specialty: 'French & Spanish', photo: 'assets/nia.jpg',
    skin: ['#8d5b3b', '#6d4329', '#4f2f1b', '#361e10'], hair: { style: 'locs', main: '#201510', hi: '#4f3527', dk: '#0e0805' },
    iris: ['#3f2715', '#170d06'], outfit: ['#2dd4bf', '#0d9488', '#115e59', '#f0fdfa'], accent: '#0d9488',
    voice: { id: 'f-karen', label: 'Karen · Warm Coach', prefer: 'Karen', rate: 0.93, pitch: 0.99, tone: 'Patient & supportive' } },
  { id: 'kayla', name: 'Kayla', age: 18, gender: 'girl', group: 'female', specialty: 'Reading & Stories', photo: 'assets/kayla.jpg',
    skin: ['#c48c66', '#a16b48', '#7d4f32', '#5b3720'], hair: { style: 'puffs', main: '#1c120d', hi: '#473025', dk: '#0b0604' },
    iris: ['#633f22', '#26160a'], outfit: ['#f472b6', '#c026d3', '#701a75', '#fdf4ff'], accent: '#c026d3',
    voice: { id: 'f-moira', label: 'Moira · Expressive Reader', prefer: 'Moira', rate: 0.91, pitch: 1.02, tone: 'Lively & clear' } },
  { id: 'tiana', name: 'Tiana', age: 19, gender: 'girl', group: 'female', specialty: 'Math & Problem Solving', photo: 'assets/tiana.jpg',
    skin: ['#7c4e31', '#5f3821', '#442615', '#2d180c'], hair: { style: 'bob', main: '#17100c', hi: '#3a2920', dk: '#0a0604' },
    iris: ['#3a2212', '#140b05'], outfit: ['#fb923c', '#ea580c', '#9a3412', '#fff7ed'], accent: '#ea580c',
    voice: { id: 'f-tessa', label: 'Tessa · Focused Scholar', prefer: 'Tessa', rate: 0.96, pitch: 0.98, tone: 'Steady & polished' } },

  // ---- 10 Male Guides (Age 18+) ----
  { id: 'leo', name: 'Leo', age: 18, gender: 'boy', group: 'male', specialty: 'Math & Algebra', photo: 'assets/leo.jpg',
    skin: ['#ffead6', '#f3c7a4', '#d8a27b', '#be825c'], hair: { style: 'sidepart', main: '#4a311f', hi: '#8b6240', dk: '#24150b' },
    iris: ['#4c7c57', '#1f3b26'], outfit: ['#3b82f6', '#1e3a8a', '#172554', '#f8fafc'], accent: '#2563eb',
    voice: { id: 'm-andrew', label: 'Andrew · Warm Mentor', prefer: 'Andrew', rate: 0.94, pitch: 1.00, tone: 'Friendly & natural' } },
  { id: 'ethan', name: 'Ethan', age: 19, gender: 'boy', group: 'male', specialty: 'Physics & Robotics', photo: 'assets/ethan.jpg',
    skin: ['#fff0e2', '#f5d0b1', '#dca985', '#bb825f'], hair: { style: 'textured', main: '#8a6035', hi: '#c99b62', dk: '#4a3016' },
    iris: ['#4f7ca6', '#1f3e5c'], outfit: ['#38bdf8', '#0369a1', '#0c4a6e', '#f0f9ff'], accent: '#0369a1',
    voice: { id: 'm-brian', label: 'Brian · Clear Instructor', prefer: 'Brian', rate: 0.95, pitch: 1.00, tone: 'Calm & articulate' } },
  { id: 'lucas', name: 'Lucas', age: 20, gender: 'boy', group: 'male', specialty: 'Science Lab & Nature',
    skin: ['#fce6d2', '#efc19c', '#cf9a73', '#ad764f'], hair: { style: 'curls', main: '#2f1e14', hi: '#664530', dk: '#160c07' },
    iris: ['#6d4c31', '#2b1b0e'], outfit: ['#34d399', '#047857', '#064e3b', '#ecfdf5'], accent: '#047857',
    voice: { id: 'm-guy', label: 'Guy · Upbeat Coach', prefer: 'Guy', rate: 0.96, pitch: 1.01, tone: 'Energetic & clear' } },
  { id: 'noah', name: 'Noah', age: 18, gender: 'boy', group: 'male', specialty: 'History & Reading',
    skin: ['#ffeede', '#f4ccad', '#d7a27f', '#b57f5d'], hair: { style: 'sidepart', main: '#7a4122', hi: '#b86c3e', dk: '#401e0c' },
    iris: ['#5b8a6b', '#22422d'], outfit: ['#94a3b8', '#334155', '#0f172a', '#f8fafc'], accent: '#334155',
    voice: { id: 'm-eric', label: 'Eric · Steady Narrator', prefer: 'Eric', rate: 0.92, pitch: 0.99, tone: 'Relaxed & smooth' } },
  { id: 'owen', name: 'Owen', age: 19, gender: 'boy', group: 'male', specialty: 'German & Italian', photo: 'assets/owen.jpg',
    skin: ['#fff3e8', '#f6d4ba', '#dea989', '#bc8262'], hair: { style: 'textured', main: '#a87d45', hi: '#dbb97c', dk: '#61441f' },
    iris: ['#5885af', '#244566'], outfit: ['#818cf8', '#4338ca', '#312e81', '#eef2ff'], accent: '#4338ca',
    voice: { id: 'm-ryan', label: 'Ryan · Crisp Speaker', prefer: 'Ryan', rate: 0.95, pitch: 1.00, tone: 'Polished & upbeat' } },
  { id: 'malik', name: 'Malik', age: 19, gender: 'boy', group: 'male', specialty: 'Algebra & Engineering',
    skin: ['#9c6846', '#7a4c2f', '#5c361e', '#3f2210'], hair: { style: 'fade', main: '#18100c', hi: '#3a281f', dk: '#080504' },
    iris: ['#452916', '#180e07'], outfit: ['#60a5fa', '#1d4ed8', '#1e3a8a', '#eff6ff'], accent: '#1d4ed8',
    voice: { id: 'm-christopher', label: 'Christopher · Strong Tutor', prefer: 'Christopher', rate: 0.93, pitch: 0.98, tone: 'Deep & reassuring' } },
  { id: 'jordan', name: 'Jordan', age: 18, gender: 'boy', group: 'male', specialty: 'Space & Astronomy',
    skin: ['#b27a54', '#8d5b3a', '#6c4227', '#4b2b17'], hair: { style: 'curls', main: '#1b120e', hi: '#422d23', dk: '#0b0705' },
    iris: ['#57361f', '#211309'], outfit: ['#a78bfa', '#6d28d9', '#4c1d95', '#f5f3ff'], accent: '#6d28d9',
    voice: { id: 'm-davis', label: 'Davis · Friendly Mentor', prefer: 'Davis', rate: 0.95, pitch: 1.01, tone: 'Warm & approachable' } },
  { id: 'caleb', name: 'Caleb', age: 20, gender: 'boy', group: 'male', specialty: 'Chemistry & Data',
    skin: ['#855336', '#673d25', '#4c2b18', '#331b0e'], hair: { style: 'locs', main: '#1d140f', hi: '#473125', dk: '#0c0806' },
    iris: ['#3c2413', '#150c06'], outfit: ['#2dd4bf', '#0f766e', '#134e4a', '#f0fdfa'], accent: '#0f766e',
    voice: { id: 'm-tony', label: 'Tony · Clear Guide', prefer: 'Tony', rate: 0.94, pitch: 0.99, tone: 'Confident & calm' } },
  { id: 'marcus', name: 'Marcus', age: 19, gender: 'boy', group: 'male', specialty: 'Spanish & Reading',
    skin: ['#c08862', '#9d6644', '#794b2f', '#58341d'], hair: { style: 'buzz', main: '#1c130e', hi: '#3f2d23', dk: '#0a0705' },
    iris: ['#5b3920', '#231409'], outfit: ['#fb923c', '#c2410c', '#7c2d12', '#fff7ed'], accent: '#c2410c',
    voice: { id: 'm-jason', label: 'Jason · Energetic Coach', prefer: 'Jason', rate: 0.97, pitch: 1.02, tone: 'Bright & motivating' } },
  { id: 'devon', name: 'Devon', age: 18, gender: 'boy', group: 'male', specialty: 'Coding & Logic',
    skin: ['#784b30', '#5a3620', '#412515', '#2b170c'], hair: { style: 'fade', main: '#160f0b', hi: '#38271e', dk: '#070504' },
    iris: ['#382212', '#120a05'], outfit: ['#4ade80', '#15803d', '#14532d', '#f0fdf4'], accent: '#15803d',
    voice: { id: 'm-daniel', label: 'Daniel · Smooth Scholar', prefer: 'Daniel', rate: 0.93, pitch: 1.00, tone: 'Articulate & warm' } },
];

const VOICE_PRESETS = GUIDE_PROFILES.map(g => ({
  ...g.voice,
  guideId: g.id,
  guideName: g.name,
  gender: g.gender,
  group: g.group,
}));

function getActiveGuide() {
  if (typeof state !== 'undefined' && state) {
    if (state.guideId) {
      const hit = GUIDE_PROFILES.find(g => g.id === state.guideId);
      if (hit) return hit;
    }
    if (state.guide === 'boy') return GUIDE_PROFILES.find(g => g.id === 'leo');
  }
  return GUIDE_PROFILES[0]; // Maya
}

function _guideHairBack(g, id) {
  const s = g.hair.style, h = g.hair.main, hi = g.hair.hi;
  if (g.gender === 'boy' && s !== 'locs') return '';
  if (s === 'afro') return `<circle cx="90" cy="64" r="56" fill="url(#${id}-hr)"/><circle cx="52" cy="52" r="22" fill="${h}"/><circle cx="128" cy="52" r="22" fill="${h}"/>`;
  if (s === 'puffs') return `<circle cx="50" cy="40" r="22" fill="url(#${id}-hr)"/><circle cx="130" cy="40" r="22" fill="url(#${id}-hr)"/><circle cx="90" cy="62" r="44" fill="${h}"/>`;
  if (s === 'braids') return `<g fill="url(#${id}-hr)">${[44,53,62,118,127,136].map(x=>`<rect x="${x-4}" y="70" width="8" height="118" rx="4"/>`).join('')}</g>`;
  if (s === 'locs') return `<g fill="url(#${id}-hr)">${[43,51,59,121,129,137].map((x,k)=>`<rect x="${x-4}" y="66" width="7.5" height="${96+(k%3)*12}" rx="3.8"/>`).join('')}</g>`;
  if (s === 'bob') return `<path d="M46 72 C40 108 42 134 52 142 L128 142 C138 134 140 108 134 72 Z" fill="url(#${id}-hr)"/>`;
  if (s === 'ponytail') return `<path d="M118 48 Q154 68 148 134 Q134 126 128 92 Z" fill="url(#${id}-hr)"/>`;
  return `<path d="M44 74 C36 124 38 168 48 198 L132 198 C142 168 144 124 136 74 Z" fill="url(#${id}-hr)"/>
          <path d="M50 86 Q44 138 54 188" fill="none" stroke="${hi}" stroke-width="2.4" opacity="0.35"/>
          <path d="M130 86 Q136 138 126 188" fill="none" stroke="${hi}" stroke-width="2.4" opacity="0.35"/>`;
}

function _guideHairFront(g, id) {
  const s = g.hair.style, h = g.hair.main, hi = g.hair.hi, dk = g.hair.dk;
  if (s === 'buzz') return `<path d="M54 68 C53 38 69 24 90 24 C111 24 127 38 126 68 C122 48 112 36 90 35 C68 36 58 48 54 68 Z" fill="url(#${id}-hr)"/>`;
  if (s === 'fade') return `<path d="M53 66 C51 32 67 19 90 19 C113 19 129 32 127 66 C123 44 114 34 90 33 C66 34 57 44 53 66 Z" fill="url(#${id}-hr)"/><rect x="58" y="21" width="64" height="16" rx="8" fill="${h}"/>`;
  if (s === 'curls') return `<g fill="url(#${id}-hr)">${[58,72,88,104,118].map((x,k)=>`<circle cx="${x}" cy="${30+(k%2)*4}" r="${14+(k===2?3:0)}"/>`).join('')}<path d="M51 70 C50 42 66 28 90 28 C114 28 130 42 129 70 C123 50 112 40 90 39 C68 40 57 50 51 70 Z"/></g>`;
  if (s === 'textured') return `<path d="M51 72 C49 34 65 18 90 17 C115 18 131 34 129 72 C125 50 116 38 102 36 C90 44 76 34 62 44 C56 49 53 60 51 72 Z" fill="url(#${id}-hr)"/><path d="M64 29 Q88 18 114 30" fill="none" stroke="${hi}" stroke-width="3.2" opacity="0.45"/>`;
  if (s === 'afro' || s === 'puffs') return `<path d="M52 72 C50 38 66 26 90 26 C114 26 130 38 128 72 C122 50 112 40 90 38 C68 40 58 50 52 72 Z" fill="url(#${id}-hr)"/>`;
  if (s === 'braids' || s === 'locs') return `<path d="M51 74 C50 34 66 22 90 22 C114 22 130 34 129 74 C122 48 112 38 90 37 C68 38 58 48 51 74 Z" fill="url(#${id}-hr)"/><line x1="90" y1="22" x2="90" y2="39" stroke="${dk}" stroke-width="2" opacity="0.5"/>`;
  if (s === 'ponytail') return `<path d="M50 76 C49 34 66 21 90 21 C114 21 131 34 130 76 C122 48 110 38 94 37 C76 41 60 50 50 76 Z" fill="url(#${id}-hr)"/><circle cx="122" cy="48" r="5" fill="${g.outfit[1]}"/>`;
  if (s === 'bob') return `<path d="M48 82 C46 34 66 20 90 20 C114 20 134 34 132 82 C125 50 114 38 96 36 C78 40 62 50 48 82 Z" fill="url(#${id}-hr)"/><path d="M51 68 Q47 98 54 128" fill="none" stroke="${h}" stroke-width="6" stroke-linecap="round"/><path d="M129 68 Q133 98 126 128" fill="none" stroke="${h}" stroke-width="6" stroke-linecap="round"/>`;
  if (g.gender === 'boy') {
    return `<path d="M51 74 C49 36 66 20 92 19 C117 18 132 36 129 74 C125 54 118 42 106 39 C95 45 81 36 67 45 C58 49 54 60 51 74 Z" fill="url(#${id}-hr)"/>
            <path d="M64 31 Q88 18 115 31" fill="none" stroke="${hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.48"/>`;
  }
  return `<path d="M50 86 C47 36 66 20 90 20 C114 20 133 36 130 86 C125 52 114 40 97 38 C82 42 64 49 50 86 Z" fill="url(#${id}-hr)"/>
          <path d="M62 34 Q86 22 112 34" fill="none" stroke="${hi}" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>
          <path d="M53 68 Q49 102 58 138" fill="none" stroke="${h}" stroke-width="6" stroke-linecap="round"/>
          <path d="M127 68 Q131 102 122 138" fill="none" stroke="${h}" stroke-width="6" stroke-linecap="round"/>`;
}

function guidePortraitSvg(guide, suffix = 'dock') {
  const g = guide || GUIDE_PROFILES[0];
  const boy = g.gender === 'boy';
  const id = `gp-${g.id}-${suffix}`;
  const [sk0, sk1, sk2, sk3] = g.skin;
  const [shHi, sh1, sh2, shTrim] = g.outfit;
  return `<svg class="rsvg" viewBox="0 0 180 220" aria-hidden="true">
    <defs>
      <radialGradient id="${id}-bg" cx="50%" cy="35%" r="72%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#dbeafe"/></radialGradient>
      <radialGradient id="${id}-sk" cx="42%" cy="34%" r="68%"><stop offset="0%" stop-color="${sk0}"/><stop offset="50%" stop-color="${sk1}"/><stop offset="85%" stop-color="${sk2}"/><stop offset="100%" stop-color="${sk3}"/></radialGradient>
      <linearGradient id="${id}-nk" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="${sk3}"/><stop offset="48%" stop-color="${sk1}"/><stop offset="100%" stop-color="${sk3}"/></linearGradient>
      <radialGradient id="${id}-hr" cx="38%" cy="22%" r="72%"><stop offset="0%" stop-color="${g.hair.hi}"/><stop offset="46%" stop-color="${g.hair.main}"/><stop offset="100%" stop-color="${g.hair.dk}"/></radialGradient>
      <linearGradient id="${id}-sh" x1="15%" y1="0%" x2="85%" y2="100%"><stop offset="0%" stop-color="${shHi}"/><stop offset="35%" stop-color="${sh1}"/><stop offset="100%" stop-color="${sh2}"/></linearGradient>
      <radialGradient id="${id}-ir" cx="40%" cy="35%" r="62%"><stop offset="0%" stop-color="${g.iris[0]}"/><stop offset="70%" stop-color="${g.iris[1]}"/><stop offset="100%" stop-color="#0f172a"/></radialGradient>
      <clipPath id="${id}-cl"><circle cx="90" cy="108" r="82"/></clipPath>
    </defs>
    <circle cx="90" cy="108" r="84" fill="#ffffff"/>
    <g clip-path="url(#${id}-cl)">
      <rect width="180" height="220" fill="url(#${id}-bg)"/>
      ${_guideHairBack(g, id)}
      <g class="rsvg-body">
        <path d="M10 212 Q18 156 64 145 L116 145 Q162 156 170 212 Z" fill="url(#${id}-sh)"/>
        ${boy
          ? `<path d="M68 145 L90 194 L112 145 Z" fill="${shTrim}"/><path d="M62 145 L75 164 L68 171 L54 152 Z" fill="${sh2}"/><path d="M118 145 L105 164 L112 171 L126 152 Z" fill="${sh2}"/>`
          : `<path d="M72 145 L90 174 L108 145 Z" fill="${shTrim}"/><path d="M64 144 Q90 166 116 144" fill="none" stroke="${shTrim}" stroke-width="4" stroke-linecap="round"/>`}
      </g>
      <rect x="77" y="121" width="26" height="34" rx="10" fill="url(#${id}-nk)"/>
      <path d="M77 125 Q90 140 103 125 L103 132 Q90 146 77 132 Z" fill="rgba(40,18,8,0.28)"/>
      <g class="rsvg-head">
        <ellipse cx="52" cy="84" rx="7" ry="11.5" fill="url(#${id}-sk)"/><ellipse cx="128" cy="84" rx="7" ry="11.5" fill="url(#${id}-sk)"/>
        <path d="${boy?'M54 74 C53 40 69 27 90 27 C111 27 127 40 126 74 C125 99 116 119 102 128 Q90 133 78 128 C64 119 55 99 54 74 Z':'M55 74 C54 40 70 28 90 28 C110 28 126 40 125 74 C124 98 114 118 100 127 Q90 132 80 127 C66 118 56 98 55 74 Z'}" fill="url(#${id}-sk)"/>
        <ellipse cx="81" cy="52" rx="12" ry="6.5" fill="#fff" opacity="0.16" transform="rotate(-10 81 52)"/>
        ${_guideHairFront(g, id)}
        <path d="${boy?'M64 69 Q74 64 84 67.5 M96 67.5 Q106 64 116 69':'M65 69 Q75 63.5 84 67 M96 67 Q105 63.5 115 69'}" fill="none" stroke="${g.hair.dk}" stroke-width="${boy?'2.8':'2.2'}" stroke-linecap="round"/>
        <g class="rsvg-eyes">
          <g transform="translate(74,80)"><path d="M-9.5 0 Q0 -6.5 9.5 0 Q0 5 -9.5 0 Z" fill="#fefefe"/><circle cx="0.3" cy="0" r="4.1" fill="url(#${id}-ir)"/><circle cx="0.3" cy="0" r="1.9" fill="#0f172a"/><circle cx="-1.3" cy="-1.5" r="1.3" fill="#fff"/><path d="M-9.5 0 Q0 -7 9.5 0" fill="none" stroke="#1e120c" stroke-width="${boy?'1.8':'2.2'}" stroke-linecap="round"/></g>
          <g transform="translate(106,80)"><path d="M-9.5 0 Q0 -6.5 9.5 0 Q0 5 -9.5 0 Z" fill="#fefefe"/><circle cx="-0.3" cy="0" r="4.1" fill="url(#${id}-ir)"/><circle cx="-0.3" cy="0" r="1.9" fill="#0f172a"/><circle cx="-1.9" cy="-1.5" r="1.3" fill="#fff"/><path d="M-9.5 0 Q0 -7 9.5 0" fill="none" stroke="#1e120c" stroke-width="${boy?'1.8':'2.2'}" stroke-linecap="round"/></g>
        </g>
        <path d="M88.5 79 L86.5 95 Q90 99 95.5 95" fill="none" stroke="rgba(45,20,10,0.34)" stroke-width="1.7" stroke-linecap="round"/>
        <g class="rsvg-mouth">
          <path class="rm-smile" d="M77 109 Q90 119 103 109 Q90 111.5 77 109 Z" fill="${boy?'#a85258':'#b34660'}"/>
          <path class="rm-teeth-s" d="M79 109.5 Q90 115 101 109.5 Q90 111.5 79 109.5 Z" fill="#fff"/>
          <ellipse class="rm-open" cx="90" cy="112" rx="8.5" ry="6" fill="#7f1d32" style="display:none"/>
          <path class="rm-teeth-o" d="M82.5 108.5 Q90 110 97.5 108.5 L96.5 110.5 Q90 111.5 83.5 110.5 Z" fill="#fff" style="display:none"/>
          <ellipse class="rm-tongue" cx="90" cy="115" rx="4.8" ry="2.5" fill="#fb7185" style="display:none"/>
        </g>
      </g>
    </g>
    <circle cx="90" cy="108" r="83" fill="none" stroke="${g.accent}" stroke-width="5" class="rsvg-ring"/>
  </svg>`;
}

function openGuidePickerModal(filterGrp = 'all') {
  const existing = document.getElementById('guide-picker-modal');
  if (existing) existing.remove();
  const cur = getActiveGuide();
  const showPhoto = !(typeof state !== 'undefined' && state && state.avatarMode === 'svg');
  const items = filterGrp === 'all' ? GUIDE_PROFILES : GUIDE_PROFILES.filter(g => g.group === filterGrp);

  const m = document.createElement('div');
  m.id = 'guide-picker-modal';
  m.className = 'vm-backdrop';
  m.innerHTML = `<div class="vm-card gp-modal" role="dialog" aria-label="Choose Your Age 18+ Guide">
    <div class="vm-head">
      <h2>👥 Choose Your Guide (20 Age 18+ Mentors)</h2>
      <button class="icon-btn mini-say" id="gp-close" aria-label="Close">✕</button>
    </div>
    <p class="vm-sub">10 Female Guides · 10 Male Guides — each with a human-like portrait and dedicated voice profile!</p>
    <div class="gp-toolbar">
      <div class="gp-tabs">${GUIDE_GROUPS.map(t => `<button type="button" class="gf-btn ${filterGrp === t.id ? 'active' : ''}" data-gp-tab="${t.id}">${t.label}</button>`).join('')}</div>
      <button type="button" class="gf-btn" id="gp-style-toggle">${showPhoto ? '🎨 Switch to SVG' : '📷 Switch to Photos'}</button>
    </div>
    <div class="gp-grid">${items.map(g => `
      <button type="button" class="gp-card ${cur.id === g.id ? 'sel' : ''}" data-gp-pick="${g.id}">
        <div class="gp-thumb" style="border:2.5px solid ${g.accent}">${showPhoto && g.photo
          ? `<img class="gp-photo" src="${g.photo}" alt="${esc(g.name)}, age ${g.age} guide" loading="lazy" />`
          : guidePortraitSvg(g, 'pick')}</div>
        <b>${esc(g.name)} (${g.age})</b>
        <small>${esc(g.specialty)}</small>
        <span class="gp-voice-tag">🎙️ ${esc(g.voice.prefer)} · ${esc(g.voice.tone)}</span>
      </button>`).join('')}</div>
  </div>`;
  document.body.appendChild(m);

  m.querySelector('#gp-close').onclick = () => m.remove();
  m.onclick = e => { if (e.target === m) m.remove(); };
  m.querySelector('#gp-style-toggle').onclick = () => {
    state.avatarMode = showPhoto ? 'svg' : 'photo';
    save();
    if (typeof Avatar !== 'undefined') Avatar.renderDock();
    openGuidePickerModal(filterGrp);
  };
  m.querySelectorAll('[data-gp-tab]').forEach(b => b.onclick = () => openGuidePickerModal(b.dataset.gpTab));
  m.querySelectorAll('[data-gp-pick]').forEach(b => b.onclick = () => {
    const g = GUIDE_PROFILES.find(x => x.id === b.dataset.gpPick);
    if (!g) return;
    state.guideId = g.id;
    state.guide = g.gender;
    if (state.avatarMode !== 'svg' && g.photo) state.avatarMode = 'photo';
    if (g.gender === 'boy') {
      state.voiceRateBoy = g.voice.rate;
      state.voicePitchBoy = g.voice.pitch;
      state.voicePresetBoy = g.voice.id;
    } else {
      state.voiceRateGirl = g.voice.rate;
      state.voicePitchGirl = g.voice.pitch;
      state.voicePresetGirl = g.voice.id;
    }
    save();
    m.remove();
    if (typeof Avatar !== 'undefined') {
      Avatar.renderDock();
      Avatar.react('wave', `Hi! I am ${g.name}, age ${g.age}, your ${g.specialty} guide. Let us learn together!`, true);
    }
  });
}
