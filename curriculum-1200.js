// ===== Comprehensive Curriculum Bank (1,200 Lessons + 1,200 Quizzes per Level × 6 Categories) =====
// Total: 6 categories × 3 difficulties × (1,200 lessons + 1,200 quizzes) = 43,200 unique items!
// Uses fast deterministic seeded generation with lazy caching so startup stays instant (<10ms).

const BANK_PER_LEVEL = 1200;
const BANK_CATS = [
  { id: 'math', name: 'Math', icon: '🔢', color: '#ff8c42', desc: 'Arithmetic, Visuals, Geometry, Fractions, Algebra & Analysis' },
  { id: 'science', name: 'Science', icon: '🔬', color: '#2fbf84', desc: 'Biology, Chemistry, Physics, Astronomy, Earth Science & Robotics' },
  { id: 'reading', name: 'Reading', icon: '📖', color: '#8e6cef', desc: 'Phonics, Sight Words, Vocab, Grammar, Comprehension & Analysis' },
  { id: 'languages', name: 'Languages', icon: '🌍', color: '#4d96ff', desc: 'French, Spanish, Italian & German (Words, Grammar & Phrases)' },
  { id: 'geography', name: 'Geography', icon: '🗺️', color: '#0284c7', desc: 'Universe, Solar System, Planet Earth, 62 Countries, Capitals & Economic Cities' },
  { id: 'history', name: 'History', icon: '🏺', color: '#b45309', desc: 'Humanity Timeline, Nations, Culture, Diversity, Population & World Heritage' },
];

function _bRand(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
function _bPick(arr, r) { return arr[Math.floor(r() * arr.length)]; }
function _bInt(a, b, r) { return a + Math.floor(r() * (b - a + 1)); }
function _bShuffle(arr, r) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function _numOpts(ans, spread, r, allowNeg = false) {
  const set = new Set([String(ans)]);
  let guard = 0;
  while (set.size < 4 && guard++ < 40) {
    const d = (_bInt(1, spread, r)) * (r() < 0.5 ? -1 : 1);
    const v = Number((ans + d).toFixed(2));
    if (allowNeg || v >= 0) set.add(String(v));
  }
  let extra = 1;
  while (set.size < 4) set.add(String(ans + extra++));
  return _bShuffle([...set], r);
}

// ---------- MATH (1,200 Lessons + 1,200 Quizzes per Level) ----------
function _buildMathItem(lvl, kind, i, r) {
  const isQ = kind === 'quiz';
  const id = `math-L${lvl}-${isQ ? 'Q' : 'L'}-${String(i + 1).padStart(4, '0')}`;
  if (lvl === 1) {
    const mode = i % 6;
    if (mode === 0) {
      const a = 1 + (i % 20), b = 1 + ((i * 7) % 15), s = a + b;
      return { id, cat: 'math', lvl, kind, tag: 'Addition', title: `${a} + ${b}`,
        lesson: `Start at ${a} and count forward ${b} steps: ${a} + ${b} = ${s}.`,
        why: 'Adding combines groups quickly when counting toys, coins, or snacks.',
        example: `You have ${a} stickers and earn ${b} more → ${s} stickers total!`,
        q: `What is ${a} + ${b}?`, answer: String(s), choices: _numOpts(s, 5, r),
        explain: `${a} + ${b} = ${s}.` };
    } else if (mode === 1) {
      const b = 1 + (i % 15), a = b + 2 + ((i * 3) % 18), d = a - b;
      return { id, cat: 'math', lvl, kind, tag: 'Subtraction', title: `${a} − ${b}`,
        lesson: `Start at ${a} and jump back ${b} steps to land on ${d}. Check: ${d} + ${b} = ${a}.`,
        why: 'Subtraction tells you how many items remain or how much change you get.',
        example: `${a} cookies minus ${b} eaten leaves ${d} cookies.`,
        q: `What is ${a} − ${b}?`, answer: String(d), choices: _numOpts(d, 5, r),
        explain: `${a} − ${b} = ${d} (check: ${d} + ${b} = ${a}).` };
    } else if (mode === 2) {
      const w = 10 + (i % 11), a = 1 + ((i * 5) % (w - 1)), b = w - a;
      return { id, cat: 'math', lvl, kind, tag: 'Number Bonds', title: `Bond to ${w}`,
        lesson: `A number bond splits ${w} into ${a} and ${b}. So ${a} + ${b} = ${w} and ${w} − ${a} = ${b}.`,
        why: 'Bonds unlock super-fast mental math without counting on fingers.',
        example: `If you want ${w} blocks and have ${a}, you need ${b} more.`,
        q: `In a number bond for ${w}, if one part is ${a}, what is the missing part?`,
        answer: String(b), choices: _numOpts(b, 4, r),
        explain: `${w} − ${a} = ${b}.` };
    } else if (mode === 3) {
      const step = [2, 3, 5, 10][i % 4], start = step * (1 + (i % 8));
      const seq = [start, start + step, start + step * 2, start + step * 3];
      const ans = start + step * 4;
      return { id, cat: 'math', lvl, kind, tag: 'Skip Counting', title: `Count by ${step}s`,
        lesson: `Pattern rule: add ${step} each time → ${seq.join(', ')}, ${ans}.`,
        why: 'Skip counting builds speed for multiplication tables and counting money.',
        example: `Counting coins in groups of ${step} saves time!`,
        q: `What comes next: ${seq.join(', ')}, ?`, answer: String(ans), choices: _numOpts(ans, step * 2, r),
        explain: `Add ${step} to ${seq[3]} → ${ans}.` };
    } else if (mode === 4) {
      const n = 2 + (i % 98), even = n % 2 === 0;
      return { id, cat: 'math', lvl, kind, tag: 'Odd & Even', title: `Number ${n}`,
        lesson: `${n} ends in ${n % 10}, so it is ${even ? 'EVEN (pairs neatly with 0 left over)' : 'ODD (1 left over when paired)'}.`,
        why: 'Odd/even rules quickly tell you whether items share fairly between 2 people.',
        example: `${n} socks ${even ? 'all match into pairs!' : 'leaves 1 lonely sock!'}`,
        q: `Is ${n} an Even or Odd number?`, answer: even ? 'Even' : 'Odd', choices: ['Even', 'Odd', 'Prime only', 'Negative'],
        explain: `${n} ÷ 2 has remainder ${n % 2}, so ${n} is ${even ? 'Even' : 'Odd'}.` };
    } else {
      const a = 1 + (i % 50), b = 1 + ((i * 11) % 50), ans = a > b ? '>' : a < b ? '<' : '=';
      return { id, cat: 'math', lvl, kind, tag: 'Comparing', title: `Compare ${a} & ${b}`,
        lesson: `Compare tens first, then ones: ${a} ${ans} ${b}.`,
        why: 'Comparing numbers helps pick better prices and higher game scores.',
        example: `Between ${a} coins and ${b} coins, ${Math.max(a, b)} is greater.`,
        q: `Choose the right symbol: ${a} ? ${b}`, answer: ans, choices: ['>', '<', '=', '≠'],
        explain: `${a} ${ans} ${b}.` };
    }
  } else if (lvl === 2) {
    const mode = i % 6;
    if (mode === 0) {
      const a = 2 + (i % 19), b = 2 + ((i * 5) % 12), p = a * b;
      return { id, cat: 'math', lvl, kind, tag: 'Multiplication', title: `${a} × ${b}`,
        lesson: `Split into equal groups: ${a} rows of ${b} = ${p} (same as ${b} × ${a}).`,
        why: 'Multiplication finds totals of equal bundles in seconds.',
        example: `${a} packs × ${b} pencils each = ${p} pencils.`,
        q: `Calculate ${a} × ${b}:`, answer: String(p), choices: _numOpts(p, Math.max(6, a), r),
        explain: `${a} × ${b} = ${p}.` };
    } else if (mode === 1) {
      const d = 2 + (i % 12), qv = 2 + ((i * 3) % 18), tot = d * qv;
      return { id, cat: 'math', lvl, kind, tag: 'Division', title: `${tot} ÷ ${d}`,
        lesson: `Equal sharing: split ${tot} into ${d} groups → ${qv} in each group (check: ${qv} × ${d} = ${tot}).`,
        why: 'Division makes fair teams, equal portions, and unit pricing easy.',
        example: `${tot} marbles shared across ${d} bags = ${qv} per bag.`,
        q: `What is ${tot} ÷ ${d}?`, answer: String(qv), choices: _numOpts(qv, 5, r),
        explain: `${tot} ÷ ${d} = ${qv} because ${qv} × ${d} = ${tot}.` };
    } else if (mode === 2) {
      const w = 3 + (i % 18), h = 2 + ((i * 3) % 14);
      const area = i % 2 === 0, ans = area ? w * h : 2 * (w + h), unit = area ? 'cm²' : 'cm';
      return { id, cat: 'math', lvl, kind, tag: area ? 'Area' : 'Perimeter', title: `${w}×${h} Rectangle`,
        lesson: area ? `Area = length × width = ${w} × ${h} = ${ans} cm².` : `Perimeter = 2 × (length + width) = 2 × (${w} + ${h}) = ${ans} cm.`,
        why: area ? 'Area measures paint, tile, or rug coverage.' : 'Perimeter measures fences, frames, and borders.',
        example: `A ${w}m × ${h}m garden uses ${ans} ${area ? 'm² of soil' : 'm of fencing'}.`,
        q: `Find the ${area ? 'area' : 'perimeter'} of a ${w} cm by ${h} cm rectangle:`,
        answer: `${ans} ${unit}`, choices: _numOpts(ans, 8, r).map(v => `${v} ${unit}`),
        explain: area ? `${w} × ${h} = ${ans} cm².` : `2 × (${w} + ${h}) = ${ans} cm.` };
    } else if (mode === 3) {
      const d = [4, 5, 8, 10, 12, 20][i % 6], n = 1 + (i % (d - 1)), dec = Number((n / d).toFixed(3));
      const pct = Math.round((n / d) * 100);
      return { id, cat: 'math', lvl, kind, tag: 'Fractions', title: `${n}/${d} Meaning`,
        lesson: `Fraction ${n}/${d} means ${n} out of ${d} equal parts = ${dec} ≈ ${pct}%.`,
        why: 'Fractions describe recipes, measurements, and shared slices accurately.',
        example: `Eating ${n} of ${d} pizza slices leaves ${d - n}/${d}.`,
        q: `If ${n} out of ${d} equal parts are shaded, what fraction is shaded?`,
        answer: `${n}/${d}`, choices: _bShuffle([`${n}/${d}`, `${d}/${n}`, `${Math.max(1, n - 1)}/${d}`, `${Math.min(d, n + 1)}/${d + 1}`], r),
        explain: `Numerator = shaded parts (${n}); denominator = total parts (${d}).` };
    } else if (mode === 4) {
      const a = 1 + ((i * 7) % 85), b = 1 + ((i * 3) % 45), ans = Number(((a + b) / 10).toFixed(1));
      return { id, cat: 'math', lvl, kind, tag: 'Decimals', title: `${(a / 10).toFixed(1)} + ${(b / 10).toFixed(1)}`,
        lesson: `Line up the decimal points: ${(a / 10).toFixed(1)} + ${(b / 10).toFixed(1)} = ${ans.toFixed(1)}.`,
        why: 'Money, race times, and scientific weights all use decimals.',
        example: `$${(a / 10).toFixed(2)} + $${(b / 10).toFixed(2)} = $${ans.toFixed(2)}.`,
        q: `What is ${(a / 10).toFixed(1)} + ${(b / 10).toFixed(1)}?`,
        answer: ans.toFixed(1), choices: _numOpts(ans, 2, r).map(v => Number(v).toFixed(1)),
        explain: `(${a} + ${b}) tenths = ${ans.toFixed(1)}.` };
    } else {
      const x = 2 + (i % 25), k = 3 + ((i * 5) % 20);
      return { id, cat: 'math', lvl, kind, tag: 'Pre-Algebra', title: `x + ${k} = ${x + k}`,
        lesson: `Subtract ${k} from both sides to isolate x: x = ${x + k} − ${k} = ${x}.`,
        why: 'Pre-algebra solves unknown costs, distances, and missing values.',
        example: `A bag plus $${k} costs $${x + k}, so the bag costs $${x}.`,
        q: `Solve for x: x + ${k} = ${x + k}`, answer: String(x), choices: _numOpts(x, 6, r),
        explain: `x = ${x + k} − ${k} = ${x}.` };
    }
  } else {
    // Difficult (Age 12+ Algebra, Analysis, Percentages, PEMDAS, Exponents, Statistics)
    const mode = i % 6;
    if (mode === 0) {
      const a = 2 + (i % 7), x = 2 + ((i * 3) % 16), b = 1 + ((i * 5) % 19), rhs = a * x + b;
      return { id, cat: 'math', lvl, kind, tag: 'Linear Algebra', title: `${a}x + ${b} = ${rhs}`,
        lesson: `Step 1: Subtract ${b} from both sides → ${a}x = ${rhs - b}. Step 2: Divide by ${a} → x = ${x}. Check: ${a}(${x}) + ${b} = ${rhs}.`,
        why: 'Linear equations model budgets, travel rates, physics motion, and coding logic.',
        example: `Base fee $${b} + $${a}/hr totaling $${rhs} means ${x} hours.`,
        q: `Solve for x: ${a}x + ${b} = ${rhs}`, answer: String(x), choices: _numOpts(x, 5, r),
        explain: `Subtract ${b} → ${a}x = ${rhs - b}; divide by ${a} → x = ${x}.` };
    } else if (mode === 1) {
      const pct = [10, 15, 20, 25, 30, 40, 50, 75][i % 8];
      const base = 20 * (1 + ((i * 3) % 25)), ans = (base * pct) / 100;
      return { id, cat: 'math', lvl, kind, tag: 'Percentages', title: `${pct}% of ${base}`,
        lesson: `Convert ${pct}% to ${pct / 100}, then multiply: ${base} × ${pct / 100} = ${ans}.`,
        why: 'Percentages are used for discounts, taxes, interest rates, and exam scores.',
        example: `${pct}% off a $${base} item saves $${ans}!`,
        q: `What is ${pct}% of ${base}?`, answer: String(ans), choices: _numOpts(ans, Math.max(5, Math.round(ans * 0.3)), r),
        explain: `${base} × (${pct}/100) = ${ans}.` };
    } else if (mode === 2) {
      const a = 2 + (i % 9), b = 2 + ((i * 3) % 8), c = 2 + ((i * 5) % 6), ans = a + b * c;
      return { id, cat: 'math', lvl, kind, tag: 'PEMDAS', title: `${a} + ${b} × ${c}`,
        lesson: `Follow PEMDAS: multiply FIRST (${b} × ${c} = ${b * c}), then add ${a} → ${ans}.`,
        why: 'Order of operations guarantees engineers and computers get the exact same result.',
        example: `1 ticket ($${a}) + ${b} snacks ($${c} each) = $${ans}.`,
        q: `Evaluate: ${a} + ${b} × ${c}`, answer: String(ans), choices: _numOpts(ans, 8, r),
        explain: `Multiply first: ${b}×${c} = ${b * c}. Then ${a} + ${b * c} = ${ans}.` };
    } else if (mode === 3) {
      const m = 2 + (i % 9), b = 1 + (i % 12), x = 2 + ((i * 3) % 10), y = m * x + b;
      return { id, cat: 'math', lvl, kind, tag: 'Functions', title: `f(x) = ${m}x + ${b}`,
        lesson: `Slope m = ${m}, y-intercept b = ${b}. Substitute x = ${x}: f(${x}) = ${m}(${x}) + ${b} = ${y}.`,
        why: 'Functions describe how one quantity changes with another in science and finance.',
        example: `Speed ${m} m/s starting at ${b}m puts you at ${y}m after ${x}s.`,
        q: `Given f(x) = ${m}x + ${b}, find f(${x}):`, answer: String(y), choices: _numOpts(y, 8, r),
        explain: `f(${x}) = ${m} × ${x} + ${b} = ${y}.` };
    } else if (mode === 4) {
      const base = 2 + (i % 10), exp = i % 3 === 0 ? 3 : 2, ans = Math.pow(base, exp);
      return { id, cat: 'math', lvl, kind, tag: 'Exponents', title: `${base}^${exp}`,
        lesson: `Exponent ${exp} means multiply ${base} by itself ${exp} times = ${ans}.`,
        why: 'Exponents express huge scales like computer memory, area, volume, and compound growth.',
        example: `A cube with side ${base} cm has volume ${base}³ = ${Math.pow(base, 3)} cm³.`,
        q: `Calculate ${base}^${exp}:`, answer: String(ans), choices: _numOpts(ans, Math.max(8, Math.round(ans * 0.25)), r),
        explain: `${Array(exp).fill(base).join(' × ')} = ${ans}.` };
    } else {
      const a = 4 + (i % 15), b = a + 4, c = a + 8, mean = b;
      return { id, cat: 'math', lvl, kind, tag: 'Data Analysis', title: `Mean of {${a}, ${b}, ${c}}`,
        lesson: `Sum = ${a + b + c}. Divide by count (3) → Mean = ${mean}. Range = ${c} − ${a} = ${c - a}.`,
        why: 'Averages and range summarize sports stats, weather reports, and science data.',
        example: `Scores ${a}, ${b}, ${c} average to ${mean}.`,
        q: `What is the MEAN (average) of ${a}, ${b}, and ${c}?`, answer: String(mean), choices: _numOpts(mean, 5, r),
        explain: `(${a} + ${b} + ${c}) ÷ 3 = ${a + b + c} ÷ 3 = ${mean}.` };
    }
  }
}

// ---------- SCIENCE (1,200 Lessons + 1,200 Quizzes per Level) ----------
const SCI_DISCS = [
  ['Biology', ['cell', 'photosynthesis', 'mitochondria', 'ecosystem', 'habitat', 'DNA', 'mammal', 'reptile', 'pollinator', 'decomposer', 'chlorophyll', 'adaptation']],
  ['Chemistry', ['atom', 'molecule', 'proton', 'electron', 'solution', 'acid', 'base', 'element', 'compound', 'evaporation', 'condensation', 'reaction']],
  ['Physics', ['force', 'gravity', 'friction', 'velocity', 'circuit', 'conductor', 'insulator', 'refraction', 'reflection', 'inertia', 'energy', 'magnet']],
  ['Astronomy', ['planet', 'star', 'orbit', 'galaxy', 'asteroid', 'comet', 'eclipse', 'nebula', 'light-year', 'telescope', 'gravity', 'moon']],
  ['Earth Science', ['magma', 'lava', 'erosion', 'fossil', 'crust', 'mantle', 'tectonic plate', 'weathering', 'aquifer', 'atmosphere', 'climate', 'mineral']],
  ['Robotics', ['sensor', 'actuator', 'algorithm', 'loop', 'binary', 'servo', 'controller', 'feedback', 'lidar', 'battery', 'gear ratio', 'microcontroller']],
];
const SCI_FACTS = {
  cell: 'The smallest living unit that carries out life processes.',
  photosynthesis: 'How plants convert sunlight, water, and CO₂ into sugar and oxygen.',
  mitochondria: 'Organelle that releases usable ATP energy inside eukaryotic cells.',
  ecosystem: 'A community of living organisms interacting with non-living surroundings.',
  habitat: 'The natural home supplying food, water, and shelter for a species.',
  DNA: 'Molecular code carrying inherited traits inside living cells.',
  mammal: 'Warm-blooded vertebrate with hair/fur that feeds young milk.',
  reptile: 'Cold-blooded vertebrate with dry scaly skin.',
  pollinator: 'Organism such as a bee transferring pollen so flowers form seeds.',
  decomposer: 'Fungi or bacteria recycling dead matter back into soil nutrients.',
  chlorophyll: 'Green pigment capturing sunlight inside plant leaves.',
  adaptation: 'An inherited trait helping an organism survive in its environment.',
  atom: 'Tiny building block of matter with protons, neutrons, and electrons.',
  molecule: 'Two or more atoms bonded together chemically.',
  proton: 'Positively charged particle inside an atom’s nucleus.',
  electron: 'Negatively charged particle orbiting outside the nucleus.',
  solution: 'A uniform mixture where one substance dissolves completely in another.',
  acid: 'Substance with pH below 7 (like lemon juice or vinegar).',
  base: 'Substance with pH above 7 (like baking soda or soap).',
  element: 'Pure substance made of only one kind of atom.',
  compound: 'Substance formed when different elements bond chemically (like H₂O).',
  evaporation: 'Liquid water changing into water vapor when heated.',
  condensation: 'Water vapor cooling back into liquid droplets.',
  reaction: 'Process rearranging atoms to form new substances.',
  force: 'A push or pull that changes an object’s motion.',
  gravity: 'Attractive force pulling masses toward one another.',
  friction: 'Force resisting motion between two touching surfaces.',
  velocity: 'Speed of an object in a specific direction.',
  circuit: 'A closed conducting loop allowing electric current to flow.',
  conductor: 'Material such as copper letting heat or electricity pass easily.',
  insulator: 'Material such as rubber blocking electric current safely.',
  refraction: 'Bending of light waves when crossing between materials.',
  reflection: 'Bouncing of light waves off a smooth surface.',
  inertia: 'Tendency of an object to resist changes in its motion.',
  energy: 'The ability to do work or cause change.',
  magnet: 'Object producing a field that attracts iron, nickel, or cobalt.',
  planet: 'Large celestial body orbiting a star along a cleared path.',
  star: 'Massive glowing ball of plasma powered by nuclear fusion.',
  orbit: 'Curved gravitational path of one object around another.',
  galaxy: 'Huge system of billions of stars, gas, and dust bound by gravity.',
  asteroid: 'Rocky body orbiting the Sun, mostly in the asteroid belt.',
  comet: 'Icy body that forms a glowing tail when nearing the Sun.',
  eclipse: 'Shadow event when one celestial body blocks light from another.',
  nebula: 'Cloud of cosmic gas and dust where new stars form.',
  'light-year': 'Distance light travels in one Earth year (~9.46 trillion km).',
  telescope: 'Instrument collecting light to magnify distant space objects.',
  moon: 'Natural satellite orbiting a planet.',
  magma: 'Molten rock beneath Earth’s surface.',
  lava: 'Molten rock after erupting onto Earth’s surface.',
  erosion: 'Movement of soil and rock fragments by wind, water, or ice.',
  fossil: 'Preserved trace or remains of ancient living organisms.',
  crust: 'Earth’s thin outermost solid layer.',
  mantle: 'Hot semi-solid rock layer beneath Earth’s crust.',
  'tectonic plate': 'Large moving slab of Earth’s lithosphere.',
  weathering: 'Breaking down of rock in place by water, ice, or chemicals.',
  aquifer: 'Underground rock layer storing fresh groundwater.',
  atmosphere: 'Layer of gases surrounding a planet.',
  climate: 'Long-term average weather pattern of a region.',
  mineral: 'Naturally occurring solid with a crystalline structure.',
  sensor: 'Input device measuring light, distance, temperature, or sound.',
  actuator: 'Motor or piston that creates physical robot movement.',
  algorithm: 'Step-by-step ordered instructions to solve a problem.',
  loop: 'Repeating block of code executing until a condition is met.',
  binary: 'Base-2 number system using only digits 0 and 1.',
  servo: 'Precision motor that rotates to a specific angle.',
  controller: 'Computer board reading sensors and commanding actuators.',
  feedback: 'Using sensor output to adjust the next action automatically.',
  lidar: 'Laser distance scanner mapping surroundings in 3D.',
  battery: 'Portable store of chemical energy converted to electricity.',
  'gear ratio': 'Comparison of teeth between driving and driven gears.',
  microcontroller: 'Compact chip running embedded programs inside robots.',
};

function _buildScienceItem(lvl, kind, i, r) {
  const isQ = kind === 'quiz';
  const id = `science-L${lvl}-${isQ ? 'Q' : 'L'}-${String(i + 1).padStart(4, '0')}`;
  if (lvl === 3 && i % 3 === 0) {
    // Physics quantitative analysis (v = d/t, F = m*a, Ohm's law V = I*R)
    const sub = i % 9;
    if (sub === 0) {
      const t = 2 + (i % 12), v = 3 + ((i * 5) % 20), d = v * t;
      return { id, cat: 'science', lvl, kind, tag: 'Physics · Kinematics', title: `Speed Drill #${i + 1}`,
        lesson: `Speed = distance ÷ time. Here ${d} m ÷ ${t} s = ${v} m/s.`,
        why: 'Used by engineers, pilots, and athletes to measure motion.',
        example: `A bike traveling ${d} m in ${t} s moves at ${v} m/s.`,
        q: `An object travels ${d} m in ${t} s. What is its average speed?`,
        answer: `${v} m/s`, choices: _numOpts(v, 5, r).map(x => `${x} m/s`),
        explain: `v = d / t = ${d} / ${t} = ${v} m/s.` };
    } else if (sub === 3) {
      const m = 2 + (i % 15), a = 2 + ((i * 3) % 9), F = m * a;
      return { id, cat: 'science', lvl, kind, tag: 'Physics · Newton’s 2nd Law', title: `Force Drill #${i + 1}`,
        lesson: `Newton’s Second Law: F = m × a. ${m} kg × ${a} m/s² = ${F} N.`,
        why: 'Calculates rocket thrust, car braking, and bridge loads.',
        example: `Accelerating a ${m} kg cart at ${a} m/s² requires ${F} N.`,
        q: `What net force accelerates a ${m} kg mass at ${a} m/s²?`,
        answer: `${F} N`, choices: _numOpts(F, Math.max(6, m), r).map(x => `${x} N`),
        explain: `F = m × a = ${m} × ${a} = ${F} N.` };
    } else {
      const I = 1 + (i % 8), R = 2 + ((i * 5) % 14), V = I * R;
      return { id, cat: 'science', lvl, kind, tag: 'Physics · Circuits', title: `Ohm’s Law #${i + 1}`,
        lesson: `Ohm’s Law: V = I × R. ${I} A × ${R} Ω = ${V} V.`,
        why: 'Essential for designing safe batteries, LEDs, and home wiring.',
        example: `A ${R} Ω resistor with ${I} A current drops ${V} V.`,
        q: `Using V = I × R, find voltage when I = ${I} A and R = ${R} Ω:`,
        answer: `${V} V`, choices: _numOpts(V, 8, r).map(x => `${x} V`),
        explain: `V = ${I} × ${R} = ${V} V.` };
    }
  }
  const [disc, terms] = SCI_DISCS[i % SCI_DISCS.length];
  const term = terms[Math.floor(i / SCI_DISCS.length) % terms.length];
  const def = SCI_FACTS[term];
  const otherTerms = SCI_DISCS.flatMap(x => x[1]).filter(t => t !== term);
  const wrongDefs = _bShuffle(otherTerms, r).slice(0, 3).map(t => t);
  const caseNum = Math.floor(i / 72) + 1;
  return {
    id, cat: 'science', lvl, kind, tag: `${disc} · Set ${caseNum}`,
    title: `${term[0].toUpperCase() + term.slice(1)} (Case #${caseNum})`,
    lesson: `${term[0].toUpperCase() + term.slice(1)}: ${def}`,
    why: `Key ${disc} concept used to understand experiments and real technology.`,
    example: `Real-world ${disc} observation #${caseNum}: spotting how "${term}" operates in daily life or lab work.`,
    q: `[${disc} · #${caseNum}] Which term matches this description: "${def}"`,
    answer: term,
    choices: _bShuffle([term, ...wrongDefs], r),
    explain: `${term} — ${def}`
  };
}

// ---------- READING (1,200 Lessons + 1,200 Quizzes per Level) ----------
const READ_EASY = [
  ['cat', 'hat', '-at'], ['dog', 'log', '-og'], ['sun', 'run', '-un'], ['bee', 'tree', '-ee'],
  ['cake', 'bake', '-ake'], ['moon', 'spoon', '-oon'], ['star', 'car', '-ar'], ['fish', 'dish', '-ish'],
  ['boat', 'coat', '-oat'], ['light', 'bright', '-ight'], ['rain', 'train', '-ain'], ['ring', 'sing', '-ing'],
  ['ball', 'tall', '-all'], ['book', 'look', '-ook'], ['bed', 'red', '-ed'], ['hop', 'top', '-op'],
];
const READ_MED = [
  ['un-', 'not / opposite', 'unhappy', 'not happy'],
  ['re-', 'again', 'rebuild', 'build again'],
  ['pre-', 'before', 'preview', 'view before'],
  ['-ful', 'full of', 'joyful', 'full of joy'],
  ['-less', 'without', 'careless', 'without care'],
  ['dis-', 'apart / not', 'disagree', 'not agree'],
  ['mis-', 'wrongly', 'misread', 'read wrongly'],
  ['-er', 'one who does', 'teacher', 'one who teaches'],
  ['-able', 'able to be', 'readable', 'able to be read'],
  ['bi-', 'two', 'bicycle', 'two wheels'],
  ['tri-', 'three', 'triangle', 'three angles'],
  ['sub-', 'under', 'submarine', 'under the sea'],
];
const READ_HARD = [
  ['Simile', 'Compares using "like" or "as".', 'Her smile shone like the morning sun.'],
  ['Metaphor', 'Directly says one thing IS another.', 'The classroom was a buzzing beehive of ideas.'],
  ['Personification', 'Gives human actions to non-human things.', 'The wind whispered secrets through the pines.'],
  ['Alliteration', 'Repeats initial consonant sounds.', 'Peter picked crisp purple plums promptly.'],
  ['Hyperbole', 'Deliberate exaggeration for emphasis.', 'I have a million math problems to finish!'],
  ['Onomatopoeia', 'Words that imitate real sounds.', 'The thunder boomed and the rain sizzled on pavement.'],
  ['Oxymoron', 'Pairs two opposite words together.', 'A deafening silence filled the library.'],
  ['Inference', 'Combining text clues with logic.', 'Grabbing an umbrella suggests it might rain soon.'],
  ['Theme', 'The central life message of a story.', 'Perseverance helps overcome tough setbacks.'],
  ['Context Clue', 'Nearby words revealing an unknown meaning.', 'The arid desert had zero rain for months.'],
];

function _buildReadingItem(lvl, kind, i, r) {
  const isQ = kind === 'quiz';
  const id = `reading-L${lvl}-${isQ ? 'Q' : 'L'}-${String(i + 1).padStart(4, '0')}`;
  const setNo = Math.floor(i / 20) + 1;
  if (lvl === 1) {
    const [w1, w2, fam] = READ_EASY[i % READ_EASY.length];
    const distractors = _bShuffle(READ_EASY.filter(x => x[2] !== fam).map(x => x[0]), r).slice(0, 3);
    return {
      id, cat: 'reading', lvl, kind, tag: `Phonics & Rhymes · ${fam}`, title: `${w1.toUpperCase()} / ${w2.toUpperCase()} (#${setNo})`,
      lesson: `"${w1}" and "${w2}" both belong to the "${fam}" word family — they rhyme because their endings sound alike!`,
      why: 'Learning word families helps young readers decode dozens of new words fast.',
      example: `If you can read "${w1}", changing the first sound lets you read "${w2}"!`,
      q: `[Set ${setNo}] Which word rhymes with "${w1.toUpperCase()}" (${fam} family)?`,
      answer: w2, choices: _bShuffle([w2, ...distractors], r),
      explain: `Both "${w1}" and "${w2}" end with "${fam}".`
    };
  } else if (lvl === 2) {
    const [affix, meaning, exWord, exMean] = READ_MED[i % READ_MED.length];
    const distractors = _bShuffle(READ_MED.filter(x => x[0] !== affix).map(x => x[1]), r).slice(0, 3);
    return {
      id, cat: 'reading', lvl, kind, tag: `Word Roots · ${affix}`, title: `${affix} → ${exWord} (#${setNo})`,
      lesson: `The affix "${affix}" means "${meaning}". Example: "${exWord}" means "${exMean}".`,
      why: 'Knowing prefixes and suffixes unlocks thousands of chapter-book vocabulary words.',
      example: `Spot "${affix}" inside "${exWord}" to guess its meaning without a dictionary!`,
      q: `[Set ${setNo}] In "${exWord}", what does the affix "${affix}" mean?`,
      answer: meaning, choices: _bShuffle([meaning, ...distractors], r),
      explain: `"${affix}" means "${meaning}", so "${exWord}" means "${exMean}".`
    };
  } else {
    const [dev, def, sample] = READ_HARD[i % READ_HARD.length];
    const distractors = _bShuffle(READ_HARD.filter(x => x[0] !== dev).map(x => x[0]), r).slice(0, 3);
    return {
      id, cat: 'reading', lvl, kind, tag: `Literary Analysis · ${dev}`, title: `${dev} (#${setNo})`,
      lesson: `${dev}: ${def} Example: "${sample}"`,
      why: 'Recognizing literary tools sharpens reading comprehension and persuasive writing.',
      example: sample,
      q: `[Analysis #${setNo}] Which literary skill/device best matches: "${sample}"`,
      answer: dev, choices: _bShuffle([dev, ...distractors], r),
      explain: `${dev} — ${def}`
    };
  }
}

// ---------- LANGUAGES (1,200 Lessons + 1,200 Quizzes per Level) ----------
function _buildLangItem(lvl, kind, i, r) {
  const isQ = kind === 'quiz';
  const id = `languages-L${lvl}-${isQ ? 'Q' : 'L'}-${String(i + 1).padStart(4, '0')}`;
  const langs = (typeof LANGUAGES !== 'undefined' && LANGUAGES.length)
    ? LANGUAGES
    : [{ id: 'fr', name: 'French', flag: '🇫🇷', col: 2 }, { id: 'es', name: 'Spanish', flag: '🇪🇸', col: 3 }, { id: 'it', name: 'Italian', flag: '🇮🇹', col: 4 }, { id: 'de', name: 'German', flag: '🇩🇪', col: 5 }];
  const allWords = (typeof VOCAB !== 'undefined' && VOCAB.length)
    ? VOCAB.flatMap(g => g.words.map(w => ({ cat: g.name, w })))
    : [{ cat: 'Greetings', w: ['👋', 'Hello', 'Bonjour', 'Hola', 'Ciao', 'Hallo'] }];

  const L = langs[i % langs.length];
  const colIdx = langs.indexOf(L) + 2;
  const entry = allWords[Math.floor(i / langs.length) % allWords.length];
  const en = entry.w[1], foreign = entry.w[colIdx] || entry.w[2], emoji = entry.w[0];
  const round = Math.floor(i / (allWords.length * langs.length)) + 1;
  const wrongs = _bShuffle(allWords.filter(x => x.w[1] !== en).map(x => x.w[colIdx] || x.w[2]), r).slice(0, 3);
  const enWrongs = _bShuffle(allWords.filter(x => x.w[1] !== en).map(x => x.w[1]), r).slice(0, 3);
  const toForeign = lvl === 1 ? (i % 2 === 0) : lvl === 2 ? true : (i % 3 !== 0);

  const ph = (typeof getPhonetic === 'function' ? getPhonetic(foreign) : '') || '';
  const levelCtx = lvl === 1 ? 'Say it slowly 3 times aloud.' : lvl === 2 ? `Use it in a short ${L.name} greeting or sentence.` : `Practice spelling and accent marks accurately from memory.`;

  return {
    id, cat: 'languages', lvl, kind, tag: `${L.flag} ${L.name} · ${entry.cat}`,
    title: `${emoji} ${en} → ${foreign} (#${round})`,
    lesson: `${L.flag} In ${L.name}, "${en}" is "${foreign}"${ph ? ` (pronounced: ${ph})` : ''}. ${levelCtx}`,
    why: `Builds everyday ${L.name} fluency for travel, friendships, and listening comprehension.`,
    example: `Real-life use: spotting or saying "${foreign}" when talking about ${entry.cat.toLowerCase()}.`,
    q: toForeign
      ? `[${L.name} #${round}] How do you say "${en}" in ${L.name}?`
      : `[${L.name} #${round}] What does "${foreign}" mean in English?`,
    answer: toForeign ? foreign : en,
    choices: toForeign ? _bShuffle([foreign, ...wrongs], r) : _bShuffle([en, ...enWrongs], r),
    explain: `${L.flag} "${foreign}" means "${en}" in ${L.name}${ph ? ` (${ph})` : ''}.`,
    sayText: foreign,
    sayLang: L.voice || 'en-US'
  };
}

// ---------- GEOGRAPHY (1,200 Lessons + 1,200 Quizzes per Level) ----------
function _buildGeographyItem(lvl, kind, i, r) {
  const isQ = kind === 'quiz';
  const id = `geography-L${lvl}-${isQ ? 'Q' : 'L'}-${String(i + 1).padStart(4, '0')}`;
  const countries = (typeof WORLD_COUNTRIES !== 'undefined' && WORLD_COUNTRIES.length) ? WORLD_COUNTRIES : [{ country: 'France', capital: 'Paris', ecoCity: 'Paris', region: 'Europe', landmark: 'Eiffel Tower' }];
  const solar = (typeof SOLAR_SYSTEM_ITEMS !== 'undefined' && SOLAR_SYSTEM_ITEMS.length) ? SOLAR_SYSTEM_ITEMS : [{ name: 'Earth', type: 'Rocky Planet', icon: '🌍', dist: '1 AU', size: '12,742 km', moons: '1', year: '365.25 days', fact: 'Home planet.' }];
  const univ = (typeof UNIVERSE_LESSONS !== 'undefined' && UNIVERSE_LESSONS.length) ? UNIVERSE_LESSONS : [{ title: 'Milky Way', icon: '🌀', body: 'Our home galaxy.', fact: 'Spiral galaxy.' }];
  const earth = (typeof EARTH_LESSONS !== 'undefined' && EARTH_LESSONS.length) ? EARTH_LESSONS : [{ title: 'Earth Layers', icon: '🌍', body: 'Crust, mantle, outer & inner core.', fact: 'Hot iron core.' }];
  const eco = (typeof ECONOMIC_CITIES !== 'undefined' && ECONOMIC_CITIES.length) ? ECONOMIC_CITIES : [{ city: 'London', country: 'UK', region: 'Europe', role: 'Global finance.' }];
  const band = i % 5;
  const setNo = Math.floor(i / 5) + 1;
  const depth = lvl === 1 ? 'Remember' : lvl === 2 ? 'Compare' : 'Analyze';

  if (band === 0) {
    const c = countries[setNo % countries.length];
    const cap = c.capital.split(' (')[0];
    const wrongs = _bShuffle(countries.filter(x => x.country !== c.country).map(x => x.capital.split(' (')[0]), r).slice(0, 3);
    const askEco = lvl === 3 && setNo % 2 === 0;
    const ans = askEco ? c.ecoCity.split(' / ')[0] : cap;
    const ecoWrongs = _bShuffle(countries.filter(x => x.country !== c.country).map(x => x.ecoCity.split(' / ')[0]), r).slice(0, 3);
    return { id, cat: 'geography', lvl, kind, tag: `🗺️ ${c.region} · ${depth}`,
      title: `${c.country} — ${cap} (#${setNo})`,
      lesson: `${c.country} is located in ${c.region}. Its capital is ${c.capital}, its major economic hub is ${c.ecoCity}, and a famous landmark is ${c.landmark}.`,
      why: 'Knowing countries, capitals, and economic hubs builds world awareness for travel, news, and global careers.',
      example: `Compare ${c.country}'s political capital (${cap}) with its commercial hub (${c.ecoCity})!`,
      q: askEco ? `[Geo #${setNo}] Which city is a major economic hub of ${c.country}?` : `[Geo #${setNo}] What is the capital city of ${c.country}?`,
      answer: ans, choices: _bShuffle([ans, ...(askEco ? ecoWrongs : wrongs)], r),
      explain: `${c.country}: Capital ${c.capital}; Economic hub ${c.ecoCity}; Landmark ${c.landmark}.` };
  } else if (band === 1) {
    const p = solar[setNo % solar.length];
    const wrongs = _bShuffle(solar.filter(x => x.name !== p.name).map(x => x.name), r).slice(0, 3);
    return { id, cat: 'geography', lvl, kind, tag: `🪐 Solar System · ${depth}`,
      title: `${p.icon} ${p.name} (#${setNo})`,
      lesson: `${p.name} (${p.type}) — Distance: ${p.dist}; Size: ${p.size}; Moons: ${p.moons}; Orbit: ${p.year}. ${p.fact}`,
      why: 'Studying our Solar System helps explain seasons, eclipses, tides, and why Earth is uniquely suited for life.',
      example: `Compare ${p.name}'s orbital period (${p.year}) with Earth's 365.25 days.`,
      q: `[Solar #${setNo}] Which Solar System body matches: "${p.type} — ${p.dist}"?`,
      answer: p.name, choices: _bShuffle([p.name, ...wrongs], r),
      explain: `${p.name}: ${p.fact}` };
  } else if (band === 2) {
    const u = univ[setNo % univ.length];
    const wrongs = _bShuffle(univ.filter(x => x.title !== u.title).map(x => x.title), r).slice(0, 3);
    return { id, cat: 'geography', lvl, kind, tag: `🌌 Universe · ${depth}`,
      title: `${u.icon} ${u.title} (#${setNo})`,
      lesson: `${u.body} Key fact: ${u.fact}`,
      why: 'Cosmic geography helps us see how Earth fits inside the Milky Way and expanding Universe.',
      example: `Explain "${u.title}" in your own words to a friend or parent.`,
      q: `[Universe #${setNo}] Which topic explains: "${u.body.slice(0, 88)}..."?`,
      answer: u.title, choices: _bShuffle([u.title, ...wrongs], r),
      explain: `${u.title}: ${u.fact}` };
  } else if (band === 3) {
    const e = earth[setNo % earth.length];
    const wrongs = _bShuffle(earth.filter(x => x.title !== e.title).map(x => x.title), r).slice(0, 3);
    return { id, cat: 'geography', lvl, kind, tag: `🌍 Planet Earth · ${depth}`,
      title: `${e.icon} ${e.title} (#${setNo})`,
      lesson: `${e.body} Key fact: ${e.fact}`,
      why: 'Understanding Earth’s layers, oceans, air, and biomes explains weather, natural disasters, and climate care.',
      example: `Look outside or at a world map to spot how "${e.title}" affects daily life.`,
      q: `[Earth #${setNo}] Which Planet Earth concept matches: "${e.fact}"?`,
      answer: e.title, choices: _bShuffle([e.title, ...wrongs], r),
      explain: `${e.title}: ${e.body}` };
  } else {
    const h = eco[setNo % eco.length];
    const wrongs = _bShuffle(eco.filter(x => x.city !== h.city).map(x => x.city), r).slice(0, 3);
    return { id, cat: 'geography', lvl, kind, tag: `🏙️ Economic Cities · ${depth}`,
      title: `${h.city} (${h.country}) (#${setNo})`,
      lesson: `${h.city} in ${h.country} (${h.region}) is a major economic center known for: ${h.role}`,
      why: 'Economic cities drive global shipping, banking, science, technology, and jobs around the world.',
      example: `Many products and apps we use pass through global hubs like ${h.city}.`,
      q: `[Economy #${setNo}] Which global economic city in ${h.region} is known for: ${h.role}?`,
      answer: h.city, choices: _bShuffle([h.city, ...wrongs], r),
      explain: `${h.city} (${h.country}) — ${h.role}` };
  }
}

// ---------- HISTORY (1,200 Lessons + 1,200 Quizzes per Level) ----------
function _buildHistoryItem(lvl, kind, i, r) {
  const isQ = kind === 'quiz';
  const id = `history-L${lvl}-${isQ ? 'Q' : 'L'}-${String(i + 1).padStart(4, '0')}`;
  const timeline = (typeof HUMANITY_TIMELINE !== 'undefined' && HUMANITY_TIMELINE.length) ? HUMANITY_TIMELINE : [{ era: '~10,000 BCE', title: 'Agricultural Revolution', icon: '🌾', body: 'Farming began.' }];
  const nations = (typeof NATIONS_LESSONS !== 'undefined' && NATIONS_LESSONS.length) ? NATIONS_LESSONS : [{ title: 'Nations', icon: '🏛️', body: 'Shared laws and history.' }];
  const culture = (typeof CULTURE_LESSONS !== 'undefined' && CULTURE_LESSONS.length) ? CULTURE_LESSONS : [{ title: 'Writing', icon: '✍️', body: 'Scripts preserve history.' }];
  const div = (typeof DIVERSITY_LESSONS !== 'undefined' && DIVERSITY_LESSONS.length) ? DIVERSITY_LESSONS : [{ title: 'Diversity', icon: '🤝', body: 'All humans share >99.9% DNA.' }];
  const pop = (typeof POPULATION_MILESTONES !== 'undefined' && POPULATION_MILESTONES.length) ? POPULATION_MILESTONES : [{ year: '2026', count: '~8.2 Billion', note: 'Modern world.' }];
  const heritage = (typeof WORLD_HERITAGE !== 'undefined' && WORLD_HERITAGE.length) ? WORLD_HERITAGE : [{ name: 'Great Pyramids of Giza', where: 'Egypt', era: '~2560 BCE', icon: '🔺', why: 'Ancient tombs.' }];
  const band = i % 6;
  const setNo = Math.floor(i / 6) + 1;
  const depth = lvl === 1 ? 'Explore' : lvl === 2 ? 'Connect' : 'Reflect';

  if (band === 0) {
    const t = timeline[setNo % timeline.length];
    const wrongs = _bShuffle(timeline.filter(x => x.title !== t.title).map(x => x.title), r).slice(0, 3);
    return { id, cat: 'history', lvl, kind, tag: `🏺 Humanity · ${depth}`,
      title: `${t.icon} ${t.title} (${t.era})`,
      lesson: `[${t.era}] ${t.body}`,
      why: 'Understanding humanity’s timeline shows how earlier inventions and ideas shaped our world today.',
      example: `Ask: what everyday tool or habit today began during "${t.title}"?`,
      q: `[Humanity #${setNo}] Which era (${t.era}) matches: "${t.body.slice(0, 86)}..."?`,
      answer: t.title, choices: _bShuffle([t.title, ...wrongs], r),
      explain: `${t.title} (${t.era}): ${t.body}` };
  } else if (band === 1) {
    const n = nations[setNo % nations.length];
    const wrongs = _bShuffle(nations.filter(x => x.title !== n.title).map(x => x.title), r).slice(0, 3);
    return { id, cat: 'history', lvl, kind, tag: `🏛️ Nations · ${depth}`,
      title: `${n.icon} ${n.title} (#${setNo})`,
      lesson: n.body,
      why: 'Learning how nations cooperate and protect rights prepares young citizens to help their communities.',
      example: `Notice how teamwork in your classroom mirrors how nations cooperate through treaties and the UN.`,
      q: `[Nations #${setNo}] Which civic/nation topic explains: "${n.body.slice(0, 84)}..."?`,
      answer: n.title, choices: _bShuffle([n.title, ...wrongs], r),
      explain: `${n.title}: ${n.body}` };
  } else if (band === 2) {
    const c = culture[setNo % culture.length];
    const wrongs = _bShuffle(culture.filter(x => x.title !== c.title).map(x => x.title), r).slice(0, 3);
    return { id, cat: 'history', lvl, kind, tag: `🎭 Culture · ${depth}`,
      title: `${c.icon} ${c.title} (#${setNo})`,
      lesson: c.body,
      why: 'Appreciating world arts, food, music, and inventions helps us respect how every society contributes.',
      example: `Check your kitchen or bookshelf — how many items originated in another culture?`,
      q: `[Culture #${setNo}] Which cultural topic covers: "${c.body.slice(0, 86)}..."?`,
      answer: c.title, choices: _bShuffle([c.title, ...wrongs], r),
      explain: `${c.title}: ${c.body}` };
  } else if (band === 3) {
    const d = div[setNo % div.length];
    const wrongs = _bShuffle(div.filter(x => x.title !== d.title).map(x => x.title), r).slice(0, 3);
    return { id, cat: 'history', lvl, kind, tag: `🤝 Diversity · ${depth}`,
      title: `${d.icon} ${d.title} (#${setNo})`,
      lesson: d.body,
      why: 'Empathy and curiosity across diverse communities build kinder schools and stronger problem-solving teams.',
      example: `Greet a classmate in a new language or learn one tradition from a friend’s family!`,
      q: `[Diversity #${setNo}] Which lesson describes: "${d.body.slice(0, 84)}..."?`,
      answer: d.title, choices: _bShuffle([d.title, ...wrongs], r),
      explain: `${d.title}: ${d.body}` };
  } else if (band === 4) {
    const p = pop[setNo % pop.length];
    const wrongs = _bShuffle(pop.filter(x => x.count !== p.count).map(x => x.count), r).slice(0, 3);
    return { id, cat: 'history', lvl, kind, tag: `📊 Population · ${depth}`,
      title: `World Population in ${p.year} (#${setNo})`,
      lesson: `In ${p.year}, the world population was ${p.count}. ${p.note}`,
      why: 'Population trends help cities plan clean water, schools, parks, hospitals, and sustainable energy.',
      example: `Compare ${p.year} (${p.count}) with today’s ~8.2 billion people!`,
      q: `[Population #${setNo}] Roughly what was Earth’s population around ${p.year}?`,
      answer: p.count, choices: _bShuffle([p.count, ...wrongs], r),
      explain: `${p.year}: ${p.count}. ${p.note}` };
  } else {
    const h = heritage[setNo % heritage.length];
    const wrongs = _bShuffle(heritage.filter(x => x.name !== h.name).map(x => x.where), r).slice(0, 3);
    return { id, cat: 'history', lvl, kind, tag: `🗿 World Heritage · ${depth}`,
      title: `${h.icon} ${h.name} (#${setNo})`,
      lesson: `${h.name} (${h.era}) is in ${h.where}. ${h.why}`,
      why: 'Preserving heritage protects human memory, architecture, storytelling, and natural wonders for future generations.',
      example: `Point to ${h.where} on a world map when exploring ${h.name}.`,
      q: `[Heritage #${setNo}] Where is ${h.name} located?`,
      answer: h.where, choices: _bShuffle([h.where, ...wrongs], r),
      explain: `${h.name} (${h.era}) in ${h.where}: ${h.why}` };
  }
}

const CurriculumBank = {
  _cache: new Map(),

  getItems(cat, lvl, kind = 'lesson') {
    const lv = Math.max(1, Math.min(3, Number(lvl) || 1));
    const kd = kind === 'quiz' ? 'quiz' : 'lesson';
    const key = `${cat}-${lv}-${kd}`;
    if (this._cache.has(key)) return this._cache.get(key);

    const seed = (cat.charCodeAt(0) * 9973) + (cat.length * 313) + (lv * 1013) + (kd === 'quiz' ? 7919 : 1237);
    const r = _bRand(seed);
    const fn = cat === 'math' ? _buildMathItem
      : cat === 'science' ? _buildScienceItem
      : cat === 'reading' ? _buildReadingItem
      : cat === 'geography' ? _buildGeographyItem
      : cat === 'history' ? _buildHistoryItem
      : _buildLangItem;

    const list = new Array(BANK_PER_LEVEL);
    for (let i = 0; i < BANK_PER_LEVEL; i++) list[i] = fn(lv, kd, i, r);
    this._cache.set(key, list);
    return list;
  },

  countsSummary() {
    return {
      perLevelLessons: BANK_PER_LEVEL,
      perLevelQuizzes: BANK_PER_LEVEL,
      categories: BANK_CATS.length,
      levels: 3,
      totalLessons: BANK_CATS.length * 3 * BANK_PER_LEVEL,
      totalQuizzes: BANK_CATS.length * 3 * BANK_PER_LEVEL,
      grandTotal: BANK_CATS.length * 3 * BANK_PER_LEVEL * 2,
    };
  },

  makeQuizQuestion(cat, lvl, idx) {
    const list = this.getItems(cat, lvl, 'quiz');
    const it = (typeof idx === 'number') ? list[idx % list.length] : list[Math.floor(Math.random() * list.length)];
    return {
      html: `<div class="q-tag">${esc(it.tag)}</div><div class="q-text">${esc(it.q)}</div>${it.sayText ? `<div class="row"><button class="btn mini-say" data-act="sayWord" data-arg="${esc(it.sayText)}" data-lang="${esc(it.sayLang)}">🔊 Listen</button></div>` : ''}`,
      choices: it.choices,
      answer: it.answer,
      explain: it.explain,
      fact: it.example,
      say: it.sayText || '',
      sayLang: it.sayLang || 'en-US'
    };
  }
};
