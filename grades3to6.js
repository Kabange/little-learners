// ===== Grades 3–6 Curriculum Extension =====
// Extends Math, Science, Reading, Languages, and Concept Guides with Grades 3–6 content
// while keeping all Grades 1–2 content untouched.

// ----- Visual Helpers for Grades 3–6 Math -----

function fractionBarHtml(num, den, color = '#4d96ff') {
  const pct = Math.round((num / den) * 100);
  let cells = '';
  for (let i = 0; i < den; i++) {
    cells += `<div class="frac-cell" style="background:${i < num ? color : 'transparent'}"></div>`;
  }
  return `<div class="frac-wrap">
    <div class="frac-bar" style="grid-template-columns:repeat(${den},1fr)">${cells}</div>
    <div class="caption">${num} shaded out of ${den} equal parts</div>
  </div>`;
}

function pctGridHtml(pct) {
  let cells = '';
  for (let i = 0; i < 100; i++) {
    cells += `<span class="pct-cell ${i < pct ? 'on' : ''}"></span>`;
  }
  return `<div class="pct-grid" aria-label="${pct} out of 100 shaded">${cells}</div>
    <div class="caption">Each tiny square = 1% (out of 100)</div>`;
}

function rectGeoSvg(w, h) {
  const rw = Math.min(200, Math.max(90, w * 18));
  const rh = Math.min(130, Math.max(60, h * 15));
  const x = (260 - rw) / 2, y = (170 - rh) / 2;
  return `<svg viewBox="0 0 260 175" width="240" height="162" class="geo-svg" aria-label="Rectangle ${w} by ${h}">
    <rect x="${x}" y="${y}" width="${rw}" height="${rh}" rx="4" fill="#d0ebff" stroke="#1d4ed8" stroke-width="4"/>
    <text x="130" y="${y - 10}" text-anchor="middle" font-size="16" font-weight="800" fill="#1e293b">${w} cm</text>
    <text x="${x - 10}" y="${y + rh / 2 + 5}" text-anchor="end" font-size="16" font-weight="800" fill="#1e293b">${h} cm</text>
  </svg>`;
}

function angleSvg(deg) {
  const rad = (deg * Math.PI) / 180;
  const cx = 110, cy = 120, r = 82;
  const x2 = cx + r * Math.cos(-rad);
  const y2 = cy + r * Math.sin(-rad);
  const arcR = 32;
  const ax = cx + arcR * Math.cos(-rad);
  const ay = cy + arcR * Math.sin(-rad);
  const large = deg > 180 ? 1 : 0;
  const arcPath = deg === 90
    ? `M ${cx + 22} ${cy} L ${cx + 22} ${cy - 22} L ${cx} ${cy - 22}`
    : `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${large} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`;
  return `<svg viewBox="0 0 220 150" width="220" height="150" class="geo-svg" aria-label="Angle ${deg} degrees">
    <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>
    <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#ff6b6b" stroke-width="5" stroke-linecap="round"/>
    <path d="${arcPath}" fill="none" stroke="#f59f00" stroke-width="3.5"/>
    <circle cx="${cx}" cy="${cy}" r="5" fill="#2b2d42"/>
    <text x="${cx + 42}" y="${cy - 18}" font-size="15" font-weight="800" fill="#2b2d42">${deg}°</text>
  </svg>`;
}

// ----- Grades 3–6 Math Question Builders -----

function makeFractionQ(num, den) {
  const ans = `${num}/${den}`;
  const set = new Set([ans]);
  while (set.size < 4) {
    const d = pick([den, Math.max(2, den + 1), Math.max(2, den - 1)]);
    const n = rand(1, Math.max(1, d - 1));
    set.add(`${n}/${d}`);
  }
  return {
    html: `<div class="prompt">What fraction is shaded?</div>${fractionBarHtml(num, den)}`,
    speak: `What fraction of the bar is shaded?`,
    choices: shuffle([...set]),
    answer: ans,
    explain: `${num} out of ${den} equal parts are shaded, which is ${ans}.`
  };
}

function makeDecimalQ(a, b, op = '+') {
  const raw = op === '+' ? a + b : a - b;
  const ans = Number(raw.toFixed(1));
  const set = new Set([ans.toFixed(1)]);
  while (set.size < 4) {
    const delta = pick([-1.0, -0.5, -0.2, 0.1, 0.2, 0.5, 1.0]);
    const cand = Math.max(0.1, Number((ans + delta).toFixed(1)));
    set.add(cand.toFixed(1));
  }
  return {
    html: `<div class="prompt">${a.toFixed(1)} ${op} ${b.toFixed(1)} = <span class="blank">?</span></div>
      <div class="caption">Line up the decimal points carefully!</div>`,
    speak: `What is ${a.toFixed(1)} ${op === '+' ? 'plus' : 'minus'} ${b.toFixed(1)}?`,
    choices: shuffle([...set]),
    answer: ans.toFixed(1),
    explain: `${a.toFixed(1)} ${op} ${b.toFixed(1)} = ${ans.toFixed(1)}.`
  };
}

function makeAreaPerimQ(w, h, mode = 'area') {
  const ans = mode === 'area' ? w * h : 2 * (w + h);
  const unit = mode === 'area' ? 'cm²' : 'cm';
  const prompt = mode === 'area' ? 'Find the AREA of the rectangle:' : 'Find the PERIMETER (all 4 sides):';
  const choices = numberChoices(ans, 6, 4).map(v => `${v} ${unit}`);
  return {
    html: `<div class="prompt long">${prompt}</div>${rectGeoSvg(w, h)}
      <div class="caption">${mode === 'area' ? 'Area = length × width' : 'Perimeter = side + side + side + side'}</div>`,
    speak: mode === 'area' ? `What is the area of a ${w} by ${h} rectangle?` : `What is the perimeter of a ${w} by ${h} rectangle?`,
    choices,
    answer: `${ans} ${unit}`,
    explain: mode === 'area' ? `${w} × ${h} = ${ans} ${unit}.` : `${w} + ${h} + ${w} + ${h} = ${ans} ${unit}.`
  };
}

function makePercentQ(pct) {
  const ans = `${pct}%`;
  const pool = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90];
  const set = new Set([ans]);
  while (set.size < 4) set.add(`${pick(pool)}%`);
  return {
    html: `<div class="prompt">What percent is shaded?</div>${pctGridHtml(pct)}`,
    speak: `What percent of the 100 grid is shaded?`,
    choices: shuffle([...set]),
    answer: ans,
    explain: `${pct} out of 100 squares are shaded, so it is ${pct}%.`
  };
}

function makePemdasQ(expr, ans, explain) {
  return {
    html: `<div class="prompt">${expr} = <span class="blank">?</span></div>
      <div class="caption">Parentheses → Multiply/Divide → Add/Subtract (PEMDAS)</div>`,
    speak: `Solve using order of operations: ${expr.replace(/×/g, 'times').replace(/÷/g, 'divided by')}`,
    choices: numberChoices(ans, 6, 0),
    answer: String(ans),
    explain
  };
}

function makeAngleQ(deg) {
  const ans = deg < 90 ? 'Acute (< 90°)' : deg === 90 ? 'Right (90°)' : deg < 180 ? 'Obtuse (> 90°)' : 'Straight (180°)';
  return {
    html: `<div class="prompt long">What type of angle is this?</div>${angleSvg(deg)}`,
    speak: `What type of angle is ${deg} degrees?`,
    choices: shuffle(['Acute (< 90°)', 'Right (90°)', 'Obtuse (> 90°)', 'Straight (180°)']),
    answer: ans,
    explain: `${deg}° is ${ans.toLowerCase()}.`
  };
}

function makeAlgebraQ(eq, x, explain) {
  return {
    html: `<div class="prompt">Solve for <b>x</b>: &nbsp; ${eq}</div>
      <div class="caption">Keep both sides balanced like a seesaw!</div>`,
    speak: `Find the value of x in ${eq}`,
    choices: numberChoices(x, 5, 1),
    answer: String(x),
    explain
  };
}

function makeBigMultDivQ(a, b, op = '×') {
  const ans = op === '×' ? a * b : a / b;
  return {
    html: `<div class="prompt">${a} ${op} ${b} = <span class="blank">?</span></div>
      <div class="caption">${op === '×' ? 'Tip: Split into tens and ones to multiply faster!' : 'Think: What number times ' + b + ' equals ' + a + '?'}</div>`,
    speak: `What is ${a} ${op === '×' ? 'times' : 'divided by'} ${b}?`,
    choices: numberChoices(ans, op === '×' ? 12 : 4, 1),
    answer: String(ans),
    explain: op === '×' ? `${a} × ${b} = ${ans}.` : `${ans} × ${b} = ${a}, so ${a} ÷ ${b} = ${ans}.`
  };
}

// ----- Register Grades 3–6 Math Generators & Topics -----
Object.assign(MathGen, {
  fractions: () => {
    const den = pick([3, 4, 5, 6, 8, 10]);
    const num = rand(1, den - 1);
    return makeFractionQ(num, den);
  },
  decimals: () => {
    const op = pick(['+', '-']);
    let a = Number((rand(11, 89) / 10).toFixed(1));
    let b = Number((rand(5, 45) / 10).toFixed(1));
    if (op === '-' && b >= a) [a, b] = [b + 1, a];
    return makeDecimalQ(a, b, op);
  },
  areaPerimeter: () => makeAreaPerimQ(rand(3, 12), rand(2, 9), pick(['area', 'perimeter'])),
  percentages: () => makePercentQ(pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90])),
  pemdas: () => {
    const a = rand(2, 8), b = rand(2, 6), c = rand(2, 5);
    const kind = pick([1, 2, 3]);
    if (kind === 1) return makePemdasQ(`${a} + ${b} × ${c}`, a + b * c, `Multiply first: ${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${a + b * c}.`);
    if (kind === 2) return makePemdasQ(`(${a} + ${b}) × ${c}`, (a + b) * c, `Parentheses first: ${a} + ${b} = ${a + b}, then ${a + b} × ${c} = ${(a + b) * c}.`);
    return makePemdasQ(`${a * b} ÷ ${b} + ${c}`, a + c, `Divide first: ${a * b} ÷ ${b} = ${a}, then ${a} + ${c} = ${a + c}.`);
  },
  angles: () => makeAngleQ(pick([30, 45, 60, 90, 110, 125, 145, 180])),
  preAlgebra: () => {
    const x = rand(2, 15), k = rand(2, 9);
    const kind = pick([1, 2, 3]);
    if (kind === 1) return makeAlgebraQ(`x + ${k} = ${x + k}`, x, `Subtract ${k} from both sides: x = ${x + k} − ${k} = ${x}.`);
    if (kind === 2) return makeAlgebraQ(`x − ${k} = ${x}`, x + k, `Add ${k} to both sides: x = ${x} + ${k} = ${x + k}.`);
    return makeAlgebraQ(`${k} × x = ${k * x}`, x, `Divide both sides by ${k}: x = ${k * x} ÷ ${k} = ${x}.`);
  },
  bigMultDiv: () => {
    if (Math.random() < 0.5) return makeBigMultDivQ(rand(11, 20), rand(3, 9), '×');
    const q = rand(4, 15), d = rand(3, 12);
    return makeBigMultDivQ(q * d, d, '÷');
  },
});

// Mark existing Grade 1–2 items explicitly
MATH_TOPICS.forEach(t => { if (!t.grade) t.grade = '1–2'; });
MATH_PACKS.forEach(p => { if (!p.grade) p.grade = '1–2'; });

MATH_TOPICS.push(
  { id: 'fractions', name: 'Fractions', icon: '🥧', ages: 'Grades 3–4', grade: '3–6' },
  { id: 'decimals', name: 'Decimals', icon: '💯', ages: 'Grades 4–5', grade: '3–6' },
  { id: 'areaPerimeter', name: 'Area & Perimeter', icon: '📐', ages: 'Grades 3–5', grade: '3–6' },
  { id: 'percentages', name: 'Percentages', icon: '📊', ages: 'Grades 5–6', grade: '3–6' },
  { id: 'bigMultDiv', name: 'Multi-Digit × & ÷', icon: '🧮', ages: 'Grades 3–5', grade: '3–6' },
  { id: 'pemdas', name: 'Order of Operations', icon: '🧠', ages: 'Grades 5–6', grade: '3–6' },
  { id: 'angles', name: 'Angles', icon: '📏', ages: 'Grades 4–5', grade: '3–6' },
  { id: 'preAlgebra', name: 'Pre-Algebra (x)', icon: '⚖️', ages: 'Grades 5–6', grade: '3–6' },
);

// Add 6 new curated packs (60 more exercises → 210 total!)
const G36_PACKS = [
  {
    id: 'p16-fractions', title: 'Visual Fractions', icon: '🥧', tag: 'Grades 3–4', grade: '3–6',
    items: [
      () => makeFractionQ(1, 2), () => makeFractionQ(1, 3), () => makeFractionQ(2, 3),
      () => makeFractionQ(3, 4), () => makeFractionQ(2, 5), () => makeFractionQ(4, 5),
      () => makeFractionQ(3, 6), () => makeFractionQ(5, 8), () => makeFractionQ(3, 8), () => makeFractionQ(7, 10),
    ]
  },
  {
    id: 'p17-decimals', title: 'Decimals & Tenths', icon: '💯', tag: 'Grades 4–5', grade: '3–6',
    items: [
      () => makeDecimalQ(1.2, 0.5, '+'), () => makeDecimalQ(2.4, 1.3, '+'), () => makeDecimalQ(3.5, 2.5, '+'),
      () => makeDecimalQ(4.6, 1.8, '+'), () => makeDecimalQ(6.2, 2.9, '+'), () => makeDecimalQ(3.8, 1.4, '-'),
      () => makeDecimalQ(5.0, 2.3, '-'), () => makeDecimalQ(7.5, 3.2, '-'), () => makeDecimalQ(8.4, 2.6, '-'), () => makeDecimalQ(9.2, 4.7, '-'),
    ]
  },
  {
    id: 'p18-areaperim', title: 'Area & Perimeter', icon: '📐', tag: 'Grades 3–5', grade: '3–6',
    items: [
      () => makeAreaPerimQ(4, 3, 'area'), () => makeAreaPerimQ(6, 5, 'area'), () => makeAreaPerimQ(8, 4, 'area'),
      () => makeAreaPerimQ(7, 6, 'area'), () => makeAreaPerimQ(10, 5, 'area'), () => makeAreaPerimQ(5, 3, 'perimeter'),
      () => makeAreaPerimQ(8, 4, 'perimeter'), () => makeAreaPerimQ(7, 7, 'perimeter'), () => makeAreaPerimQ(9, 6, 'perimeter'), () => makeAreaPerimQ(12, 5, 'perimeter'),
    ]
  },
  {
    id: 'p19-percent', title: 'Percentages (100-Grid)', icon: '📊', tag: 'Grades 5–6', grade: '3–6',
    items: [
      () => makePercentQ(10), () => makePercentQ(20), () => makePercentQ(25), () => makePercentQ(30), () => makePercentQ(40),
      () => makePercentQ(50), () => makePercentQ(60), () => makePercentQ(70), () => makePercentQ(75), () => makePercentQ(90),
    ]
  },
  {
    id: 'p20-pemdas', title: 'Order of Operations', icon: '🧠', tag: 'Grades 5–6', grade: '3–6',
    items: [
      () => makePemdasQ('2 + 3 × 4', 14, 'Multiply first: 3 × 4 = 12, then 2 + 12 = 14.'),
      () => makePemdasQ('(2 + 3) × 4', 20, 'Parentheses first: 2 + 3 = 5, then 5 × 4 = 20.'),
      () => makePemdasQ('10 − 2 × 3', 4, 'Multiply first: 2 × 3 = 6, then 10 − 6 = 4.'),
      () => makePemdasQ('12 ÷ 3 + 5', 9, 'Divide first: 12 ÷ 3 = 4, then 4 + 5 = 9.'),
      () => makePemdasQ('18 ÷ (3 + 3)', 3, 'Parentheses first: 3 + 3 = 6, then 18 ÷ 6 = 3.'),
      () => makePemdasQ('5 × 4 − 6', 14, 'Multiply first: 5 × 4 = 20, then 20 − 6 = 14.'),
      () => makePemdasQ('(8 − 2) × 5', 30, 'Parentheses first: 8 − 2 = 6, then 6 × 5 = 30.'),
      () => makePemdasQ('4 + 16 ÷ 4', 8, 'Divide first: 16 ÷ 4 = 4, then 4 + 4 = 8.'),
      () => makePemdasQ('3 × (4 + 2) − 5', 13, 'Parentheses: 6, multiply: 18, subtract 5 = 13.'),
      () => makePemdasQ('24 ÷ 6 × 2', 8, 'Left to right: 24 ÷ 6 = 4, then 4 × 2 = 8.'),
    ]
  },
  {
    id: 'p21-angalg', title: 'Angles & Pre-Algebra', icon: '⚖️', tag: 'Grades 4–6', grade: '3–6',
    items: [
      () => makeAngleQ(45), () => makeAngleQ(90), () => makeAngleQ(130), () => makeAngleQ(180), () => makeAngleQ(65),
      () => makeAlgebraQ('x + 8 = 15', 7, '15 − 8 = 7.'),
      () => makeAlgebraQ('x − 6 = 11', 17, '11 + 6 = 17.'),
      () => makeAlgebraQ('4 × x = 36', 9, '36 ÷ 4 = 9.'),
      () => makeAlgebraQ('3 × x = 24', 8, '24 ÷ 3 = 8.'),
      () => makeAlgebraQ('x + 14 = 25', 11, '25 − 14 = 11.'),
    ]
  },
];

G36_PACKS.forEach(p => {
  p.offset = TOTAL_BANK_EXERCISES;
  p.exIds = p.items.map((_, ii) => `ex-${TOTAL_BANK_EXERCISES + ii + 1}`);
  MATH_PACKS.push(p);
  TOTAL_BANK_EXERCISES += p.items.length;
});

// ----- Grades 3–6 Science Topics (40 brand-new questions → 122 total!) -----
SCIENCE_TOPICS.forEach(t => { if (!t.grade) t.grade = '1–2'; });

SCIENCE_TOPICS.push(
  {
    id: 'ecosystems', name: 'Ecosystems', icon: '🌲', grade: '3–6', questions: [
      { lvl: 2, e: '🌱', q: 'In a food chain, plants are called…', c: ['Producers', 'Predators', 'Decomposers', 'Consumers'], fact: 'Producers make their own food using sunlight!' },
      { lvl: 2, e: '🍄', q: 'Mushrooms and bacteria that break down dead plants are…', c: ['Decomposers', 'Producers', 'Herbivores', 'Mammals'], fact: 'Decomposers recycle nutrients back into the soil!' },
      { lvl: 2, e: '🦊', q: 'An animal that hunts other animals for food is a…', c: ['Predator', 'Prey', 'Producer', 'Pollinator'], fact: 'The animal being hunted is called the prey.' },
      { lvl: 2, e: '🐻', q: 'An animal that eats BOTH plants and meat is an…', c: ['Omnivore', 'Herbivore', 'Carnivore', 'Producer'], fact: 'Bears, raccoons, and humans are omnivores!' },
      { lvl: 2, e: '🪸', q: 'Which ecosystem is home to colorful coral and clownfish?', c: ['Coral reef', 'Tundra', 'Desert', 'Taiga'], fact: 'Coral reefs shelter about 25% of all ocean species!' },
      { lvl: 2, e: '🦎', q: 'How does camouflage help a chameleon survive?', c: ['Hides from predators', 'Makes it fly', 'Stores water', 'Makes it roar'], fact: 'Blending into leaves keeps many animals safe.' },
      { lvl: 3, e: '🌧️', q: 'Which biome gets the MOST rainfall all year long?', c: ['Tropical rainforest', 'Desert', 'Arctic tundra', 'Grassland'], fact: 'Rainforests produce huge amounts of Earth’s oxygen.' },
      { lvl: 3, e: '🐻‍❄️', q: 'What helps polar bears stay warm in freezing Arctic water?', c: ['Thick fur and blubber', 'Wet scales', 'Feathers', 'Hollow bones'], fact: 'A layer of fat called blubber traps body heat!' },
      { lvl: 3, e: '🦋', q: 'When butterflies fly south for winter, that is called…', c: ['Migration', 'Hibernation', 'Photosynthesis', 'Erosion'], fact: 'Monarch butterflies migrate thousands of miles each fall!' },
      { lvl: 3, e: '🐝', q: 'What happens if bees disappear from a meadow ecosystem?', c: ['Fewer flowers and fruits grow', 'More apples grow', 'It stops raining', 'Rocks melt'], fact: 'Pollinators help plants reproduce!' },
    ]
  },
  {
    id: 'earth', name: 'Earth & Rocks', icon: '🌋', grade: '3–6', questions: [
      { lvl: 2, e: '🌋', q: 'Hot melted rock beneath Earth’s surface is called…', c: ['Magma', 'Fossil', 'Granite', 'Sand'], fact: 'When magma erupts onto the surface, we call it lava!' },
      { lvl: 2, e: '🪨', q: 'Rocks formed from cooled lava or magma are…', c: ['Igneous rocks', 'Sedimentary rocks', 'Fossils', 'Crystals only'], fact: 'Basalt and granite are famous igneous rocks.' },
      { lvl: 2, e: '🦕', q: 'Fossils are MOST often found in which type of rock?', c: ['Sedimentary rock', 'Fresh lava', 'Glass', 'Icebergs'], fact: 'Layers of mud and sand slowly harden around ancient bones!' },
      { lvl: 2, e: '💧', q: 'When water turns into invisible gas and rises into the air, that is…', c: ['Evaporation', 'Condensation', 'Erosion', 'Freezing'], fact: 'The Sun heats puddles and oceans to drive evaporation.' },
      { lvl: 2, e: '☁️', q: 'When water vapor cools and turns into cloud droplets, that is…', c: ['Condensation', 'Evaporation', 'Melting', 'Friction'], fact: 'Condensation also creates dew drops on morning grass!' },
      { lvl: 3, e: '🌊', q: 'Wind and water slowly wearing away and carrying rock is…', c: ['Erosion', 'Magnetism', 'Gravity', 'Condensation'], fact: 'The Grand Canyon was carved by river erosion over millions of years!' },
      { lvl: 3, e: '🌍', q: 'What is the outermost solid layer of the Earth called?', c: ['Crust', 'Core', 'Mantle', 'Atmosphere'], fact: 'We live on the crust — Earth’s thinnest layer!' },
      { lvl: 3, e: '🔥', q: 'Earth’s super-hot center is made mostly of…', c: ['Iron and nickel', 'Water and ice', 'Sand and wood', 'Plastic'], fact: 'Earth’s core is almost as hot as the surface of the Sun!' },
      { lvl: 3, e: '🌎', q: 'Shaking ground caused by shifting tectonic plates is an…', c: ['Earthquake', 'Eclipse', 'Hurricane', 'Avalanche'], fact: 'Earth’s crust is broken into giant puzzle pieces called plates.' },
      { lvl: 3, e: '♻️', q: 'Which natural resource is RENEWABLE (won’t run out quickly)?', c: ['Sunlight', 'Coal', 'Oil', 'Gasoline'], fact: 'Solar, wind, and water power are renewable energy sources.' },
    ]
  },
  {
    id: 'energy', name: 'Energy & Circuits', icon: '⚡', grade: '3–6', questions: [
      { lvl: 2, e: '💡', q: 'What is needed for electricity to flow through a circuit?', c: ['A closed loop', 'An open gap', 'Only plastic', 'No power source'], fact: 'Opening a switch breaks the loop and turns the light off!' },
      { lvl: 2, e: '🔩', q: 'Which material is a good CONDUCTOR of electricity?', c: ['Copper wire', 'Rubber band', 'Wooden stick', 'Plastic straw'], fact: 'Metals let electricity flow through easily.' },
      { lvl: 2, e: '🧤', q: 'Which material is an INSULATOR that blocks electricity?', c: ['Rubber', 'Iron', 'Silver', 'Aluminum'], fact: 'Wires are wrapped in plastic or rubber to keep us safe!' },
      { lvl: 2, e: '☀️', q: 'Solar panels turn sunlight into…', c: ['Electrical energy', 'Sound waves', 'Magnetism', 'Gravity'], fact: 'Spacecraft and houses both use solar panels.' },
      { lvl: 2, e: '🧲', q: 'Two NORTH poles of magnets will…', c: ['Repel (push away)', 'Attract (stick)', 'Melt', 'Freeze'], fact: 'Opposite poles attract; matching poles repel!' },
      { lvl: 3, e: '🎢', q: 'A roller coaster waiting at the very top of a hill has…', c: ['Potential energy', 'Sound energy', 'Chemical energy', 'Zero energy'], fact: 'Potential energy is stored energy ready to move!' },
      { lvl: 3, e: '🏃', q: 'Energy of a moving object (like a rolling ball) is called…', c: ['Kinetic energy', 'Potential energy', 'Static energy', 'Solar energy'], fact: 'Faster movement = more kinetic energy!' },
      { lvl: 3, e: '🌈', q: 'When light bends as it passes from air into water, that is…', c: ['Refraction', 'Reflection', 'Absorption', 'Vibration'], fact: 'That is why a straw looks bent inside a glass of water!' },
      { lvl: 3, e: '🪞', q: 'Light bouncing off a smooth mirror is called…', c: ['Reflection', 'Refraction', 'Erosion', 'Evaporation'], fact: 'Smooth, shiny surfaces reflect light cleanly.' },
      { lvl: 3, e: '⚙️', q: 'A ramp that helps lift heavy boxes is a simple machine called an…', c: ['Inclined plane', 'Pulley', 'Lever', 'Gear'], fact: 'Ramps reduce the force needed to lift something up!' },
    ]
  },
  {
    id: 'humanSystems', name: 'Body Systems', icon: '🧬', grade: '3–6', questions: [
      { lvl: 2, e: '🍽️', q: 'Which system breaks down food into nutrients for energy?', c: ['Digestive system', 'Skeletal system', 'Respiratory system', 'Solar system'], fact: 'Digestion starts right in your mouth when you chew!' },
      { lvl: 2, e: '💨', q: 'Your lungs and windpipe belong to the…', c: ['Respiratory system', 'Circulatory system', 'Digestive system', 'Muscular system'], fact: 'You take about 20,000 breaths every single day!' },
      { lvl: 2, e: '❤️', q: 'Your heart, blood, and blood vessels form the…', c: ['Circulatory system', 'Nervous system', 'Skeletal system', 'Digestive system'], fact: 'Arteries carry blood away from your heart; veins bring it back.' },
      { lvl: 2, e: '🧠', q: 'Your brain, spinal cord, and nerves form the…', c: ['Nervous system', 'Respiratory system', 'Muscular system', 'Skeletal system'], fact: 'Nerve signals zoom faster than a race car!' },
      { lvl: 2, e: '💪', q: 'What pulls on bones to help your body bend and walk?', c: ['Muscles', 'Lungs', 'Veins', 'Stomach'], fact: 'You have over 600 muscles in your body!' },
      { lvl: 3, e: '🛡️', q: 'Which tiny cells fight germs inside your blood?', c: ['White blood cells', 'Red blood cells', 'Skin flakes', 'Bone cells'], fact: 'Red blood cells carry oxygen; white cells fight infection!' },
      { lvl: 3, e: '🦴', q: 'Which bone protects your brain like a helmet?', c: ['Skull', 'Ribcage', 'Femur', 'Spine'], fact: 'Your ribcage protects your heart and lungs.' },
      { lvl: 3, e: '🔬', q: 'What is the tiniest living building block of your body?', c: ['A cell', 'A muscle', 'A lung', 'An atom'], fact: 'Your body has trillions of cells working together!' },
      { lvl: 3, e: '🥗', q: 'Which nutrient helps build and repair strong muscles?', c: ['Protein', 'Sugar only', 'Salt only', 'Oil only'], fact: 'Beans, eggs, fish, nuts, and chicken are rich in protein!' },
      { lvl: 3, e: '⚡', q: 'Pulling your hand off something hot instantly is a…', c: ['Reflex', 'Dream', 'Digestion', 'Hibernation'], fact: 'Reflexes protect you before you even finish thinking!' },
    ]
  },
);

// ----- Grades 3–6 Reading Content (Vocab, Grammar + 4 longer stories!) -----
READING_TOPICS.forEach(t => { if (!t.grade) t.grade = '1–2'; });

READING_TOPICS.push(
  { id: 'vocab36', name: 'Vocabulary & Clues', icon: '📚', ages: 'Grades 3–6', grade: '3–6' },
  { id: 'grammar36', name: 'Grammar & Sentences', icon: '📝', ages: 'Grades 3–6', grade: '3–6' },
);

const VOCAB_36_Q = [
  { lvl: 2, e: '🦁', q: '“The courageous firefighter rescued the puppy.” What does courageous mean?', c: ['Brave', 'Sleepy', 'Angry', 'Tiny'], hint: 'Rescuing a puppy from danger takes bravery!' },
  { lvl: 2, e: '💧', q: '“The clear glass was transparent.” What does transparent mean?', c: ['You can see right through it', 'Very heavy', 'Loud', 'Colorful'], hint: 'Clean windows are transparent.' },
  { lvl: 2, e: '🏜️', q: '“The desert was arid with almost no rain.” What does arid mean?', c: ['Very dry', 'Flooded', 'Freezing', 'Snowy'], hint: 'No rain makes land dry.' },
  { lvl: 2, e: '🔎', q: 'Which word is a SYNONYM (same meaning) for “enormous”?', c: ['Huge', 'Tiny', 'Fast', 'Quiet'], hint: 'Think of a giant elephant!' },
  { lvl: 2, e: '❄️', q: 'Which word is an ANTONYM (opposite) of “ancient”?', c: ['Modern', 'Old', 'Dusty', 'Historic'], hint: 'Ancient means very, very old.' },
  { lvl: 2, e: '🔄', q: 'What does the prefix “un-” mean in “unhappy” and “unkind”?', c: ['Not', 'Again', 'Before', 'Very'], hint: 'Unhappy = not happy.' },
  { lvl: 3, e: '🔁', q: 'What does the prefix “re-” mean in “rebuild” and “reread”?', c: ['Again', 'Never', 'Under', 'Half'], hint: 'Reread = read again!' },
  { lvl: 3, e: '🧩', q: '“The scientist inspected the fossil carefully.” What does inspected mean?', c: ['Examined closely', 'Threw away', 'Hid underground', 'Painted'], hint: 'Scientists look closely for details.' },
  { lvl: 3, e: '🌿', q: '“The butterfly was fragile, so we held it gently.” Fragile means…', c: ['Easily broken', 'Heavy as iron', 'Super loud', 'Sticky'], hint: 'Glass ornaments are fragile too.' },
  { lvl: 3, e: '🏃', q: '“She felt exhausted after running 5 miles.” Exhausted means…', c: ['Very tired', 'Brand new', 'Curious', 'Cheerful'], hint: 'Running 5 miles uses lots of energy!' },
  { lvl: 3, e: '🌍', q: 'Which word is a SYNONYM for “curious”?', c: ['Inquisitive (eager to learn)', 'Bored', 'Sleepy', 'Careless'], hint: 'Curious kids ask lots of questions!' },
  { lvl: 3, e: '🤝', q: '“The team cooperated to finish the puzzle.” Cooperated means…', c: ['Worked together', 'Argued loudly', 'Walked away', 'Slept'], hint: 'Co- means together!' },
  { lvl: 3, e: '⚡', q: 'What does the suffix “-less” mean in “fearless” and “careless”?', c: ['Without', 'Full of', 'Before', 'Small'], hint: 'Fearless = without fear!' },
  { lvl: 3, e: '🌟', q: '“The painting was magnificent!” Magnificent means…', c: ['Grand and impressive', 'Broken', 'Hidden', 'Ordinary'], hint: 'Think of something amazing to look at.' },
  { lvl: 3, e: '📖', q: '“He made a prediction about the ending.” Prediction means…', c: ['A smart guess about what comes next', 'A drawing', 'A mistake', 'A song'], hint: 'Pre- means before!' },
];

const GRAMMAR_36_Q = [
  { lvl: 2, e: '🏷️', q: 'In “The fast cheetah ran,” which word is a NOUN (person, place, or thing)?', c: ['cheetah', 'fast', 'ran', 'The'], hint: 'A cheetah is an animal (a thing).' },
  { lvl: 2, e: '🏃', q: 'In “Maya kicked the ball,” which word is the VERB (action)?', c: ['kicked', 'Maya', 'the', 'ball'], hint: 'What action did Maya do?' },
  { lvl: 2, e: '🎨', q: 'In “He wore a bright jacket,” which word is the ADJECTIVE (describes)?', c: ['bright', 'wore', 'jacket', 'He'], hint: 'Adjectives describe nouns!' },
  { lvl: 2, e: '⏱️', q: 'Which word is the ADVERB in “The turtle walked slowly”?', c: ['slowly', 'turtle', 'walked', 'The'], hint: 'Adverbs often end in -ly and describe verbs.' },
  { lvl: 2, e: '❓', q: 'Which punctuation mark ends a question?', c: ['?', '.', '!', ','], hint: 'Ask yourself: where is it?' },
  { lvl: 2, e: '👥', q: 'What is the plural of “child”?', c: ['children', 'childs', 'childes', 'childen'], hint: 'It is an irregular plural!' },
  { lvl: 2, e: '✍️', q: 'Which sentence uses a PRONOUN correctly?', c: ['She loves reading.', 'Her loves reading.', 'Them plays soccer.', 'Him went home.'], hint: 'Use “She” as the subject of the sentence.' },
  { lvl: 3, e: '🔗', q: 'Which word is a CONJUNCTION joining two ideas?', c: ['because', 'purple', 'jump', 'desk'], hint: 'Words like and, but, or, because connect clauses!' },
  { lvl: 3, e: '✨', q: '“The stars danced like diamonds.” This is a…', c: ['Simile (uses like/as)', 'Verb tense', 'Question', 'Fragment'], hint: 'Comparisons using “like” or “as” are similes.' },
  { lvl: 3, e: '🦁', q: '“His backpack was a brick.” Comparing WITHOUT like/as is a…', c: ['Metaphor', 'Simile', 'Comma', 'Prefix'], hint: 'Metaphors say one thing IS another!' },
  { lvl: 3, e: '📍', q: 'Choose the correct homophone: “___ going to the museum.”', c: ['They’re', 'Their', 'There', 'Thier'], hint: 'They’re = They are.' },
  { lvl: 3, e: '📖', q: 'What is the past tense of “write”?', c: ['wrote', 'writed', 'writing', 'writtened'], hint: 'Yesterday I ___ a story.' },
  { lvl: 3, e: '🗣️', q: 'Which punctuation shows someone is speaking out loud?', c: ['Quotation marks (“ ”)', 'Hyphen (-)', 'Slash (/)', 'Semicolon (;)'], hint: 'Put quotes around spoken words.' },
  { lvl: 3, e: '🧩', q: 'Identify the complete sentence:', c: ['The dog chased the frisbee.', 'Chased the frisbee.', 'Under the big oak tree.', 'Running very fast.'], hint: 'A complete sentence needs a subject AND a verb.' },
  { lvl: 3, e: '🔤', q: 'Which word is capitalized correctly as a PROPER noun?', c: ['Earth / Tuesday / Paris', 'earth / tuesday / paris', 'Dog / Apple / Chair', 'Run / Happy / Fast'], hint: 'Specific names of places, days, and people get capitals.' },
];

SHORT_STORIES.forEach(s => { if (!s.grade) s.grade = '1–2'; });

SHORT_STORIES.push(
  {
    id: 'lighthouse', lvl: 3, grade: '3–6', title: 'The Clockmaker’s Lighthouse', icon: '🗼',
    text: 'High on a rocky cliff stood an old striped lighthouse whose spinning lantern had stopped turning after a fierce autumn storm. Twelve-year-old Elena carried her grandfather’s brass wrench up 94 spiral stairs. Inside the glass dome, she spotted a tiny rusted gear jamming the clockwork. After brushing it clean and adding a drop of oil, the giant golden beam swept across the dark harbor once again — guiding two fishing boats safely home.',
    questions: [
      { q: 'Why had the lighthouse lantern stopped turning?', c: ['A rusted gear jammed the clockwork', 'It ran out of glass', 'Birds hid the bulb', 'The stairs collapsed'] },
      { q: 'How many spiral stairs did Elena climb?', c: ['94 stairs', '12 stairs', '200 stairs', '45 stairs'] },
      { q: 'How did fixing the light help the harbor?', c: ['Guided two fishing boats safely home', 'Stopped the rain', 'Built a new bridge', 'Cleaned the rocks'] },
    ]
  },
  {
    id: 'deep-trench', lvl: 3, grade: '3–6', title: 'Secrets of the Deep Trench', icon: '🌊',
    text: 'Sunlight fades quickly beneath the ocean’s surface, and two miles down the water is completely dark and freezing cold. Yet scientists inside the submarine Horizon were amazed by what flashed outside their thick windows: jellyfish glowing neon blue and tiny anglerfish waving bright lanterns. Animals in the deep sea make their own chemical light called bioluminescence to find food, signal friends, and distract predators in the darkness.',
    questions: [
      { q: 'What is chemical light made by ocean animals called?', c: ['Bioluminescence', 'Photosynthesis', 'Refraction', 'Evaporation'] },
      { q: 'Why do deep-sea animals produce light?', c: ['To find food, signal friends, or distract predators', 'To warm up the ocean', 'To attract boats', 'To melt ice'] },
      { q: 'What was the name of the submarine?', c: ['Horizon', 'Neptune', 'Voyager', 'Comet'] },
    ]
  },
  {
    id: 'solar-sail', lvl: 3, grade: '3–6', title: 'The Solar Sail Race', icon: '🚀',
    text: 'Unlike rockets that burn tons of fuel, a solar sail spacecraft unfurls a mirror-thin sheet wider than a basketball court. Tiny packets of sunlight called photons bounce off the shiny sail and gently nudge the craft forward. At first the push feels lighter than a feather, but in frictionless space the speed adds up day after day — allowing engineers to send small explorers past Mars without carrying heavy fuel tanks!',
    questions: [
      { q: 'What pushes a solar sail spacecraft forward?', c: ['Photons (packets of sunlight)', 'Ocean waves', 'Heavy rocket fuel', 'Jet engines'] },
      { q: 'Why does the gentle push build huge speed over time?', c: ['Space has no friction to slow it down', 'The sail turns into iron', 'Planets pull it backward', 'The Sun cools off'] },
      { q: 'How wide is the solar sail described in the passage?', c: ['Wider than a basketball court', 'Smaller than a coin', 'About one pencil long', 'As tall as a house'] },
    ]
  },
  {
    id: 'rooftop-garden', lvl: 3, grade: '3–6', title: 'The Garden on the Roof', icon: '🏙️',
    text: 'In the middle of a crowded concrete city, Marcus’s school turned its flat rooftop into a thriving community garden. Students built raised wooden beds filled with compost, planted tomatoes, basil, and sunflowers, and collected rainwater in blue barrels for watering. By October, they had harvested over 60 pounds of fresh vegetables to donate to the neighborhood kitchen — proving even tiny city spaces can grow healthy food and attract bees.',
    questions: [
      { q: 'How did the students water the rooftop garden?', c: ['Rainwater collected in blue barrels', 'Melted snow from Antarctica', 'Seawater from the harbor', 'Juice boxes'] },
      { q: 'How much produce did they harvest by October?', c: ['Over 60 pounds', 'About 5 pounds', 'Zero pounds', '500 pounds'] },
      { q: 'What else did the rooftop garden help attract to the city?', c: ['Bees', 'Penguins', 'Whales', 'Polar bears'] },
    ]
  },
);

// ----- Grades 3–6 Languages (3 new groups × 8 = 24 words/phrases × 4 langs = 96 translations → 408 total!) -----
VOCAB.forEach(v => { if (!v.grade) v.grade = '1–2'; });

VOCAB.push(
  {
    id: 'travel', name: 'Travel & Places', icon: '🗺️', grade: '3–6', words: [
      ['✈️', 'Airport', 'Aéroport', 'Aeropuerto', 'Aeroporto', 'Flughafen'],
      ['🚆', 'Train station', 'Gare', 'Estación de tren', 'Stazione', 'Bahnhof'],
      ['📚', 'Library', 'Bibliothèque', 'Biblioteca', 'Biblioteca', 'Bibliothek'],
      ['🏥', 'Hospital', 'Hôpital', 'Hospital', 'Ospedale', 'Krankenhaus'],
      ['🏛️', 'Museum', 'Musée', 'Museo', 'Museo', 'Museum'],
      ['🌳', 'Park', 'Parc', 'Parque', 'Parco', 'Park'],
      ['⬅️', 'Left', 'Gauche', 'Izquierda', 'Sinistra', 'Links'],
      ['➡️', 'Right', 'Droite', 'Derecha', 'Destra', 'Rechts'],
    ]
  },
  {
    id: 'verbs', name: 'Action Verbs', icon: '🏃', grade: '3–6', words: [
      ['📖', 'To read', 'Lire', 'Leer', 'Leggere', 'Lesen'],
      ['✍️', 'To write', 'Écrire', 'Escribir', 'Scrivere', 'Schreiben'],
      ['🗣️', 'To speak', 'Parler', 'Hablar', 'Parlare', 'Sprechen'],
      ['🎧', 'To listen', 'Écouter', 'Escuchar', 'Ascoltare', 'Zuhören'],
      ['🏃', 'To run', 'Courir', 'Correr', 'Correre', 'Laufen'],
      ['🏊', 'To swim', 'Nager', 'Nadar', 'Nuotare', 'Schwimmen'],
      ['🍳', 'To cook', 'Cuisiner', 'Cocinar', 'Cucinare', 'Kochen'],
      ['💡', 'To learn', 'Apprendre', 'Aprender', 'Imparare', 'Lernen'],
    ]
  },
  {
    id: 'phrases', name: 'Everyday Phrases', icon: '💬', grade: '3–6', words: [
      ['😊', 'How are you?', 'Comment ça va ?', '¿Cómo estás?', 'Come stai?', 'Wie geht es dir?'],
      ['🙌', 'My name is…', 'Je m’appelle…', 'Me llamo…', 'Mi chiamo…', 'Ich heiße…'],
      ['🕒', 'What time is it?', 'Quelle heure est-il ?', '¿Qué hora es?', 'Che ore sono?', 'Wie spät ist es?'],
      ['💧', 'May I have water?', 'De l’eau, s’il vous plaît', 'Agua, por favor', 'Acqua, per favore', 'Wasser, bitte'],
      ['❓', 'I don’t understand', 'Je ne comprends pas', 'No entiendo', 'Non capisco', 'Ich verstehe nicht'],
      ['🤝', 'Nice to meet you', 'Enchanté', 'Mucho gusto', 'Piacere di conoscerti', 'Freut mich'],
      ['🗺️', 'Where is the park?', 'Où est le parc ?', '¿Dónde está el parque?', 'Dov’è il parco?', 'Wo ist der Park?'],
      ['🎉', 'See you tomorrow!', 'À demain !', '¡Hasta mañana!', 'A domani!', 'Bis morgen!'],
    ]
  },
);

// ----- Extend Concept Guides for ALL new Grade 3–6 topics -----
CONCEPT_GUIDES.math.push(
  { id: 'fractions', icon: '🥧', title: 'Fractions (Grades 3–4)', grade: '3–6', what: 'A fraction shows equal parts of one whole — the bottom number (denominator) tells how many equal slices, and the top (numerator) tells how many you have.', why: 'Fractions let us measure accurately when things are less than 1 whole.', example: 'Cutting a pizza into 8 equal slices and eating 3 means you ate 3/8 of the pizza!' },
  { id: 'decimals', icon: '💯', title: 'Decimals (Grades 4–5)', grade: '3–6', what: 'Decimals show parts smaller than 1 using a decimal point (tenths like 0.5 and hundredths like 0.25).', why: 'All money prices, race times, and digital measurements use decimals!', example: 'Buying a $2.50 snack and a $1.30 juice totals $3.80 — adding decimals keeps your budget exact.' },
  { id: 'areaPerimeter', icon: '📐', title: 'Area & Perimeter (Grades 3–5)', grade: '3–6', what: 'Perimeter is the distance around the outside edge; Area is the space covered inside (length × width).', why: 'Used whenever people build fences, paint walls, buy rugs, or plant gardens.', example: 'A garden bed 6 m long and 4 m wide needs 20 m of fence (perimeter) and 24 m² of soil (area)!' },
  { id: 'percentages', icon: '📊', title: 'Percentages (Grades 5–6)', grade: '3–6', what: 'Percent literally means “out of 100” — so 50% is half (50/100) and 25% is one quarter!', why: 'Store discounts, test scores, phone battery levels, and weather rain chances all use percentages.', example: 'Seeing “25% off” on a $40 backpack means you save $10 and pay only $30!' },
  { id: 'bigMultDiv', icon: '🧮', title: 'Multi-Digit × & ÷ (Grades 3–5)', grade: '3–6', what: 'Multiplying and dividing bigger numbers by breaking them into tens and ones.', why: 'Helps solve real budgets, distances, cooking batches, and planning events quickly.', example: '14 classrooms each needing 8 boxes of markers is 14 × 8 = 112 boxes!' },
  { id: 'pemdas', icon: '🧠', title: 'Order of Operations / PEMDAS (Grades 5–6)', grade: '3–6', what: 'The universal math rule for which step goes first: Parentheses → Exponents → Multiply/Divide → Add/Subtract.', why: 'Ensures everyone around the world gets the exact same right answer — including calculators and computers!', example: 'In “2 + 3 × 4”, doing 3 × 4 first gives 14 — buying 1 notebook ($2) and 3 pens ($4 each) really costs $14!' },
  { id: 'angles', icon: '📏', title: 'Angles (Grades 4–5)', grade: '3–6', what: 'An angle measures the turn between two rays: Acute (<90°), Right (90°), Obtuse (>90°), Straight (180°).', why: 'Architects, pilots, game designers, and skateboarders all use angles to build and steer.', example: 'The corner of a door frame is a 90° right angle so it shuts straight without getting stuck!' },
  { id: 'preAlgebra', icon: '⚖️', title: 'Pre-Algebra / Solve for x (Grades 5–6)', grade: '3–6', what: 'A letter like “x” stands for a mystery number; keep both sides of “=” balanced to uncover it.', why: 'Algebra lets you solve unknown prices, science formulas, and write computer code!', example: 'If 4 movie tickets cost $36 total (4 × x = 36), solving for x shows each ticket is $9!' },
);

CONCEPT_GUIDES.science.push(
  { id: 'ecosystems', icon: '🌲', title: 'Ecosystems & Food Webs (Grades 3–6)', grade: '3–6', what: 'Producers (plants), consumers (animals), and decomposers (fungi/bacteria) all linked together in a habitat.', why: 'Shows how protecting one species (like bees or trees) protects the entire community.', example: 'Composting kitchen scraps lets decomposers turn peels into rich soil for a garden!' },
  { id: 'earth', icon: '🌋', title: 'Earth, Rocks & Water Cycle (Grades 3–6)', grade: '3–6', what: 'Covers magma, igneous/sedimentary rocks, fossils, tectonic plates, erosion, evaporation, and condensation.', why: 'Explains earthquakes, weather, clean drinking water, and renewable energy choices.', example: 'Morning dew forming on cool grass is condensation — the exact same step that builds clouds!' },
  { id: 'energy', icon: '⚡', title: 'Energy, Light & Circuits (Grades 3–6)', grade: '3–6', what: 'Explores closed electrical circuits, conductors/insulators, magnets, refraction, and potential vs. kinetic energy.', why: 'Everything modern — lamps, bikes, Wi-Fi, solar panels — runs on energy and circuits.', example: 'Flipping a wall switch closes a copper circuit so electricity lights up your bedroom!' },
  { id: 'humanSystems', icon: '🧬', title: 'Human Body Systems (Grades 3–6)', grade: '3–6', what: 'How digestive, respiratory, circulatory, nervous, skeletal, and muscular systems team up inside you.', why: 'Helps you understand nutrition, sports performance, healing, and healthy habits.', example: 'Eating protein helps rebuild muscles after soccer practice while sleep heals your body!' },
);

CONCEPT_GUIDES.reading.push(
  { id: 'vocab36', icon: '📚', title: 'Vocabulary & Context Clues (Grades 3–6)', grade: '3–6', what: 'Using surrounding sentence clues, prefixes (un-, re-), suffixes (-less), synonyms, and antonyms to unlock new words.', why: 'Helps older readers read chapter books, science articles, and instructions independently.', example: 'Even if you never saw “arid” before, the clue “desert with no rain” tells you it means very dry!' },
  { id: 'grammar36', icon: '📝', title: 'Grammar & Figurative Language (Grades 3–6)', grade: '3–6', what: 'Nouns, verbs, adjectives, adverbs, punctuation, homophones (their/there/they’re), similes, and metaphors.', why: 'Clear grammar makes your essays, stories, and messages shine and easy for everyone to understand.', example: 'Knowing “They’re” means “they are” helps you write crisp school reports with zero mix-ups!' },
);

CONCEPT_GUIDES.languages.push(
  { id: 'travel', icon: '🗺️', title: 'Travel, Verbs & Real Sentences (Grades 3–6)', grade: '3–6', what: 'Moving from single words to action verbs and full conversational phrases for everyday life.', why: 'Combining verbs and places lets you actually ask questions, navigate cities, and hold real chats!', example: 'Asking “Où est le parc ?” (French) or “¿Dónde está el parque?” (Spanish) helps you explore a new city!' },
);
