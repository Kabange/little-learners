// ===== Visual Math helpers & generators =====
// Each generator takes a level (1 = easy / Grade 1, 2 = medium / Grade 1-2, 3 = hard / Grade 2+)
// and returns: { html, speak, choices: [string], answer: string, explain, fact? }

const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const THINGS = ['🍎', '⭐', '🐶', '🎈', '🍪', '🐟', '🌸', '🚗', '🦋', '🍓', '⚽', '🐥'];

function numberChoices(answer, spread = 3, min = 0) {
  const set = new Set([answer]);
  let guard = 0;
  while (set.size < 4 && guard++ < 120) {
    const n = answer + rand(-spread, spread);
    if (n >= min && n !== answer) set.add(n);
  }
  let filler = Math.max(min, answer + 1);
  while (set.size < 4) {
    if (!set.has(filler)) set.add(filler);
    filler++;
  }
  return shuffle([...set]).map(String);
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function factorPairs(n) {
  const pairs = [];
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) pairs.push([i, n / i]);
  }
  return pairs;
}

// ----- Visual building blocks -----

function group(emoji, n, crossed = 0, compact = false) {
  let s = '';
  for (let i = 0; i < n; i++) {
    s += `<span class="${i >= n - crossed ? 'gone' : ''}">${emoji}</span>`;
  }
  return `<div class="group ${compact ? 'compact' : ''}">${s}</div>`;
}

// Classic ten-frame (2 rows x 5 cols). Shows `first` blue dots + `second` orange dots (or crossed-out `gone` dots).
function tenFrameHtml(total, second = 0, crossed = 0) {
  const frames = Math.max(1, Math.ceil(total / 10));
  let html = '<div class="ten-frames">';
  for (let f = 0; f < frames; f++) {
    html += '<div class="ten-frame">';
    for (let i = 0; i < 10; i++) {
      const idx = f * 10 + i;
      let cls = '';
      if (idx < total) {
        if (crossed > 0 && idx >= total - crossed) cls = 'dot gone-dot';
        else if (second > 0 && idx >= total - second) cls = 'dot add-dot';
        else cls = 'dot base-dot';
      }
      html += `<div class="tf-cell">${cls ? `<span class="${cls}"></span>` : ''}</div>`;
    }
    html += '</div>';
  }
  return html + '</div>';
}

// Base-ten blocks visual for numbers 0..100 (supports crossing out `sub` to show subtraction visually!)
function baseTenHtml(num, sub = 0, mode = 'sub') {
  const tens = Math.floor(num / 10);
  const ones = num % 10;
  let subTens = 0, subOnes = 0;
  let regroups = false;

  if (mode === 'sub' && sub > 0) {
    subTens = Math.floor(sub / 10);
    subOnes = sub % 10;
    if (subOnes > ones) {
      // Visual note: one ten rod gets broken into 10 ones cubes
      regroups = true;
    }
  }

  let html = '<div class="b10-wrap">';
  if (mode === 'sub' && regroups) {
    // Show ungrouped form clearly: (tens - 1) full rods + (ones + 10) loose ones so crossing out is exact!
    const drawTens = Math.max(0, tens - 1);
    const drawOnes = ones + 10;
    html += '<div class="b10-rods">';
    for (let i = 0; i < drawTens; i++) {
      const gone = i >= drawTens - subTens;
      html += `<div class="b10-rod ${gone ? 'b10-gone' : ''}" title="10">${'<i class="u"></i>'.repeat(10)}</div>`;
    }
    html += '</div><div class="b10-ones">';
    for (let i = 0; i < drawOnes; i++) {
      const gone = i >= drawOnes - subOnes;
      html += `<div class="b10-one ${gone ? 'b10-gone' : ''}" title="1"></div>`;
    }
    html += '</div>';
    html += `<div class="caption b10-note">Tip: 1 ten-rod broke into 10 ones cubes! Crossed out: ${subTens} ten${subTens === 1 ? '' : 's'} &amp; ${subOnes} one${subOnes === 1 ? '' : 's'}.</div>`;
  } else if (mode === 'add' && sub > 0) {
    // Show first number in blue, second number (`sub`) in orange
    const t2 = Math.floor(sub / 10), o2 = sub % 10;
    html += '<div class="b10-group">';
    html += '<div class="b10-rods">';
    for (let i = 0; i < tens; i++) html += `<div class="b10-rod">${'<i class="u"></i>'.repeat(10)}</div>`;
    html += '</div><div class="b10-ones">';
    for (let i = 0; i < ones; i++) html += '<div class="b10-one"></div>';
    html += '</div></div><span class="op">+</span><div class="b10-group b10-second">';
    html += '<div class="b10-rods">';
    for (let i = 0; i < t2; i++) html += `<div class="b10-rod">${'<i class="u"></i>'.repeat(10)}</div>`;
    html += '</div><div class="b10-ones">';
    for (let i = 0; i < o2; i++) html += '<div class="b10-one"></div>';
    html += '</div></div>';
  } else {
    html += '<div class="b10-rods">';
    for (let i = 0; i < tens; i++) {
      const gone = mode === 'sub' && sub > 0 && i >= tens - subTens;
      html += `<div class="b10-rod ${gone ? 'b10-gone' : ''}" title="10">${'<i class="u"></i>'.repeat(10)}</div>`;
    }
    html += '</div><div class="b10-ones">';
    for (let i = 0; i < ones; i++) {
      const gone = mode === 'sub' && sub > 0 && i >= ones - subOnes;
      html += `<div class="b10-one ${gone ? 'b10-gone' : ''}" title="1"></div>`;
    }
    html += '</div>';
  }
  html += '</div>';
  return html;
}

// Part-Part-Whole Number Bond SVG
function numberBondSvg(whole, partA, partB, missing = 'partB') {
  const showW = missing === 'whole' ? '?' : whole;
  const showA = missing === 'partA' ? '?' : partA;
  const showB = missing === 'partB' ? '?' : partB;
  const cW = missing === 'whole' ? '#fff3bf' : '#ffd8a8';
  const cA = missing === 'partA' ? '#fff3bf' : '#d0ebff';
  const cB = missing === 'partB' ? '#fff3bf' : '#d3f9d8';
  const sW = missing === 'whole' ? '#ff8c42' : '#ff8c42';
  const sA = missing === 'partA' ? '#ff8c42' : '#4d96ff';
  const sB = missing === 'partB' ? '#ff8c42' : '#2fbf84';

  return `<svg class="bond-svg" viewBox="0 0 260 175" width="240" height="162" aria-label="Number bond">
    <line x1="130" y1="54" x2="64" y2="122" stroke="#8d99ae" stroke-width="6" stroke-linecap="round"/>
    <line x1="130" y1="54" x2="196" y2="122" stroke="#8d99ae" stroke-width="6" stroke-linecap="round"/>
    <circle cx="130" cy="46" r="36" fill="${cW}" stroke="${sW}" stroke-width="5"/>
    <text x="130" y="55" text-anchor="middle" font-size="28" font-weight="800" fill="${missing === 'whole' ? '#e8590c' : '#2b2d42'}">${showW}</text>
    <text x="130" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#666">WHOLE</text>
    <circle cx="64" cy="128" r="33" fill="${cA}" stroke="${sA}" stroke-width="5"/>
    <text x="64" y="137" text-anchor="middle" font-size="26" font-weight="800" fill="${missing === 'partA' ? '#e8590c' : '#2b2d42'}">${showA}</text>
    <text x="64" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#666">PART</text>
    <circle cx="196" cy="128" r="33" fill="${cB}" stroke="${sB}" stroke-width="5"/>
    <text x="196" y="137" text-anchor="middle" font-size="26" font-weight="800" fill="${missing === 'partB' ? '#e8590c' : '#2b2d42'}">${showB}</text>
    <text x="196" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#666">PART</text>
  </svg>`;
}

// Multiplication visual array (1..10 x 1..10)
function arrayHtml(rows, cols, emoji = null) {
  const useDots = rows * cols > 36;
  let html = `<div class="mult-array" style="grid-template-columns: repeat(${cols}, minmax(0, 1fr));">`;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      html += useDots
        ? `<span class="arr-dot" style="background:${r % 2 === 0 ? '#ff8c42' : '#4d96ff'}"></span>`
        : `<span class="arr-emoji">${emoji || '⭐'}</span>`;
    }
  }
  html += '</div>';
  return `${html}<div class="caption">${rows} row${rows === 1 ? '' : 's'} × ${cols} in each row</div>`;
}

// Equal sharing baskets for visual division (divisor 1..10)
function divisionHtml(total, divisor, emoji = '🍪', revealCount = true) {
  const perBasket = Math.floor(total / divisor);
  let html = `<div class="baskets ${divisor > 5 ? 'many' : ''}">`;
  for (let b = 0; b < divisor; b++) {
    let items = '';
    if (revealCount) {
      if (perBasket <= 10) {
        items = Array.from({ length: perBasket }, () => `<span>${emoji}</span>`).join('');
      } else {
        items = `<b>${perBasket}</b> ${emoji}`;
      }
    } else {
      items = '<span class="basket-q">?</span>';
    }
    html += `<div class="basket"><div class="basket-num">Basket ${b + 1}</div><div class="basket-items">${items}</div></div>`;
  }
  html += '</div>';
  return html;
}

// Buddy-pairing visual for Odd vs Even
function pairUpHtml(n) {
  const pairs = Math.floor(n / 2);
  const leftover = n % 2;
  let html = '<div class="pairs-wrap">';
  for (let i = 0; i < pairs; i++) {
    html += `<div class="pair-box"><span class="buddy">😊</span><span class="buddy">😊</span></div>`;
  }
  if (leftover) {
    html += `<div class="pair-box lonely"><span class="buddy">🤔</span><span class="lonely-tag">alone!</span></div>`;
  }
  html += '</div>';
  return html;
}

// Visual dots for Prime vs Composite exploration
function rectGridHtml(rows, cols, color = '#4d96ff') {
  let html = `<div class="factor-rect"><div class="fr-grid" style="grid-template-columns: repeat(${cols}, 1fr);">`;
  for (let i = 0; i < rows * cols; i++) {
    html += `<span class="fr-dot" style="background:${color}"></span>`;
  }
  html += `</div><div class="fr-label">${rows} × ${cols}</div></div>`;
  return html;
}

// Simple number line visual (small jumps)
function numberLineHtml(start, end, highlight = null, step = 1) {
  let html = '<div class="nline">';
  for (let i = start; i <= end; i += step) {
    html += `<span class="nl-tick ${i === highlight ? 'nl-hi' : ''}">${i}</span>`;
  }
  return html + '</div>';
}

// ===== Question formatters (used by BOTH dynamic MathGen & static 120-exercise bank) =====

function makeBondQ(whole, partA, missing = 'partB') {
  const partB = whole - partA;
  const ans = missing === 'whole' ? whole : missing === 'partA' ? partA : partB;
  const eq = missing === 'whole'
    ? `${partA} + ${partB} = <span class="blank">?</span>`
    : missing === 'partA'
      ? `<span class="blank">?</span> + ${partB} = ${whole}`
      : `${partA} + <span class="blank">?</span> = ${whole}`;
  return {
    html: `<div class="prompt">Complete the number bond!</div>${numberBondSvg(whole, partA, partB, missing)}<div class="eq-sub">${eq}</div>`,
    speak: missing === 'whole' ? `${partA} and ${partB} make what number?` : `${missing === 'partA' ? partB : partA} and what number make ${whole}?`,
    choices: numberChoices(ans, whole > 20 ? 10 : whole > 10 ? 4 : 3, 0),
    answer: String(ans),
    explain: `${partA} + ${partB} = ${whole}. So the missing number is ${ans}!`
  };
}

function makeAddQ(a, b, style = 'auto') {
  const sum = a + b;
  const e = pick(THINGS);
  let visual = '';
  if (style === 'tenframe' || (style === 'auto' && sum <= 20 && a <= 10 && b <= 10 && Math.random() < 0.5)) {
    visual = tenFrameHtml(sum, b);
  } else if (style === 'blocks' || (style === 'auto' && sum > 20)) {
    visual = baseTenHtml(a, b, 'add');
  } else if (a <= 10 && b <= 10) {
    visual = `<div class="eq-visual">${group(e, a)}<span class="op">+</span>${group(e, b)}</div>`;
  } else {
    visual = baseTenHtml(a, b, 'add');
  }
  return {
    html: `<div class="prompt">${a} + ${b} = <span class="blank">?</span></div>${visual}`,
    speak: `What is ${a} plus ${b}?`,
    choices: numberChoices(sum, sum > 40 ? 10 : 3, 0),
    answer: String(sum),
    explain: sum > 20
      ? `Add the tens (${Math.floor(a / 10) * 10} + ${Math.floor(b / 10) * 10}) and ones (${a % 10} + ${b % 10}): ${a} + ${b} = ${sum}!`
      : `Start at ${a} and count up ${b} more: ${sum}!`
  };
}

function makeSubQ(a, b) {
  const ans = a - b;
  const e = pick(THINGS);
  let visual = '';
  if (a <= 12) {
    visual = group(e, a, b);
  } else if (a <= 20 && Math.random() < 0.45) {
    visual = tenFrameHtml(a, 0, b);
  } else {
    visual = baseTenHtml(a, b, 'sub');
  }
  return {
    html: `<div class="prompt">${a} − ${b} = <span class="blank">?</span></div>${visual}`,
    speak: `What is ${a} take away ${b}?`,
    choices: numberChoices(ans, a > 30 ? 10 : 3, 0),
    answer: String(ans),
    explain: `Start at ${a} and take away ${b}. Count what is NOT crossed out: ${ans}!`
  };
}

function makeMultQ(a, b) {
  const ans = a * b;
  const e = pick(THINGS);
  return {
    html: `<div class="prompt">${a} × ${b} = <span class="blank">?</span></div>${arrayHtml(a, b, e)}`,
    speak: `What is ${a} times ${b}?`,
    choices: numberChoices(ans, Math.max(4, Math.max(a, b)), 0),
    answer: String(ans),
    explain: `${a} rows of ${b} makes ${ans}! (${Array.from({ length: a }, () => b).join(' + ')} = ${ans})`
  };
}

function makeDivQ(divisor, quotient) {
  const total = divisor * quotient;
  const e = pick(['🍪', '🍎', '🍓', '⭐', '🎈', '🐟', '🧁', '🥕']);
  return {
    html: `<div class="prompt">${total} ÷ ${divisor} = <span class="blank">?</span></div>
      <div class="caption">Share <b>${total}</b> ${e} equally into <b>${divisor}</b> basket${divisor === 1 ? '' : 's'}!</div>
      ${divisionHtml(total, divisor, e, true)}`,
    speak: `What is ${total} divided by ${divisor}? Share ${total} equally into ${divisor} baskets.`,
    choices: numberChoices(quotient, Math.max(3, Math.floor(quotient / 2) + 2), 1),
    answer: String(quotient),
    explain: `Each basket gets ${quotient} ${e}, so ${total} ÷ ${divisor} = ${quotient}!`
  };
}

function makeOddEvenQ(n) {
  const isEven = n % 2 === 0;
  const ans = isEven ? 'Even' : 'Odd';
  return {
    html: `<div class="prompt">Is <b>${n}</b> odd or even?</div>${n <= 20 ? pairUpHtml(n) : `<div class="big-num">${n}</div><div class="caption">Hint: Look at the last digit (<b>${n % 10}</b>)!</div>`}`,
    speak: `Is ${n} odd or even?`,
    choices: ['Even', 'Odd'],
    answer: ans,
    explain: isEven
      ? `${n} is EVEN! Every buddy has a partner (ends in ${n % 10}).`
      : `${n} is ODD! One is left without a partner (ends in ${n % 10}).`
  };
}

function makePrimeQ(n) {
  const prime = isPrime(n);
  const ans = prime ? 'Prime' : 'Composite';
  const pairs = factorPairs(n);
  const colors = ['#4d96ff', '#2fbf84', '#ff8c42', '#9b72f2'];
  const rects = `<div class="factor-wrap">${pairs.slice(0, 1).map(([r, c]) => rectGridHtml(r, c, '#4d96ff')).join('')}</div>`;
  const altText = prime
    ? `Only 1 × ${n} works — so ${n} is PRIME! 💎`
    : `You can also make ${pairs.slice(1).map(([r, c]) => `${r} × ${c}`).join(' or ')} — so ${n} is COMPOSITE!`;
  return {
    html: `<div class="prompt">Is <b>${n}</b> prime or composite?</div>
      <div class="caption">Can ${n} make a rectangle other than 1 × ${n}?</div>
      ${rects}`,
    speak: `Is ${n} a prime number or a composite number?`,
    choices: ['Prime', 'Composite'],
    answer: ans,
    explain: altText,
    fact: `${n}: ${pairs.map(([r, c]) => `${r}×${c}`).join(', ')}. ${altText}`
  };
}

function makePlaceValueQ(n) {
  const tens = Math.floor(n / 10), ones = n % 10;
  return {
    html: `<div class="prompt">What number do the blocks show?</div>${baseTenHtml(n, 0, 'none')}<div class="caption">Each tall rod = 10 · Each small cube = 1</div>`,
    speak: 'What number do these tens rods and ones cubes show?',
    choices: numberChoices(n, 12, 10),
    answer: String(n),
    explain: `${tens} ten${tens === 1 ? '' : 's'} (${tens * 10}) + ${ones} one${ones === 1 ? '' : 's'} = ${n}!`
  };
}

function makeWordQ(item) {
  return {
    html: `<div class="big-emoji">${item.e}</div><div class="prompt long">${item.q}</div>`,
    speak: item.q,
    choices: numberChoices(item.a, Math.max(3, Math.ceil(item.a * 0.25)), 0),
    answer: String(item.a),
    explain: item.explain
  };
}

const SHAPES_DATA = [
  { name: 'Circle', svg: '<circle cx="50" cy="50" r="40"/>', sides: 0 },
  { name: 'Square', svg: '<rect x="12" y="12" width="76" height="76"/>', sides: 4 },
  { name: 'Triangle', svg: '<polygon points="50,8 92,88 8,88"/>', sides: 3 },
  { name: 'Rectangle', svg: '<rect x="4" y="25" width="92" height="50"/>', sides: 4 },
  { name: 'Pentagon', svg: '<polygon points="50,6 94,38 77,92 23,92 6,38"/>', sides: 5 },
  { name: 'Hexagon', svg: '<polygon points="27,8 73,8 96,50 73,92 27,92 4,50"/>', sides: 6 },
  { name: 'Star', svg: '<polygon points="50,5 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38"/>', sides: 10 },
  { name: 'Oval', svg: '<ellipse cx="50" cy="50" rx="45" ry="30"/>', sides: 0 },
];

function makeShapeQ(name, askSides = false) {
  const s = SHAPES_DATA.find(x => x.name === name) || SHAPES_DATA[0];
  const color = pick(['#ff6b6b', '#4d96ff', '#6bcb77', '#ffd93d', '#c77dff']);
  const svg = `<svg viewBox="0 0 100 100" width="145" height="145" fill="${color}" stroke="#333" stroke-width="3">${s.svg}</svg>`;
  if (askSides && s.sides > 2) {
    return {
      html: `<div class="prompt">How many sides?</div>${svg}`,
      speak: `How many sides does this ${s.name} have?`,
      choices: numberChoices(s.sides, 2, 3),
      answer: String(s.sides),
      explain: `A ${s.name.toLowerCase()} has ${s.sides} sides.`
    };
  }
  const others = shuffle(SHAPES_DATA.filter(x => x.name !== s.name)).slice(0, 3).map(x => x.name);
  return {
    html: `<div class="prompt">What shape is this?</div>${svg}`,
    speak: 'What shape is this?',
    choices: shuffle([s.name, ...others]),
    answer: s.name,
    explain: `That is a ${s.name.toLowerCase()}!`
  };
}

function makeTimeQ(h, m) {
  const fmt = (hh, mm) => `${hh}:${String(mm).padStart(2, '0')}`;
  const ans = fmt(h, m);
  const set = new Set([ans]);
  const mins = m === 0 ? [0, 30] : m === 30 ? [0, 30] : [0, 15, 30, 45];
  while (set.size < 4) set.add(fmt(rand(1, 12), pick(mins)));
  const hAngle = (h % 12) * 30 + m * 0.5, mAngle = m * 6;
  let ticks = '';
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 - 90) * Math.PI / 180;
    ticks += `<text x="${50 + 36 * Math.cos(a)}" y="${50 + 36 * Math.sin(a) + 4}" font-size="11" text-anchor="middle" fill="#333" font-weight="bold">${i}</text>`;
  }
  const svg = `<svg viewBox="0 0 100 100" width="185" height="185">
    <circle cx="50" cy="50" r="47" fill="#fff" stroke="#4d96ff" stroke-width="5"/>${ticks}
    <line x1="50" y1="50" x2="50" y2="28" stroke="#ff6b6b" stroke-width="5" stroke-linecap="round" transform="rotate(${hAngle} 50 50)"/>
    <line x1="50" y1="50" x2="50" y2="14" stroke="#333" stroke-width="3" stroke-linecap="round" transform="rotate(${mAngle} 50 50)"/>
    <circle cx="50" cy="50" r="3.5" fill="#333"/></svg>`;
  return {
    html: `<div class="prompt">What time is it?</div>${svg}<div class="caption">🔴 short hand = hour · ⚫ long hand = minutes</div>`,
    speak: 'What time does the clock show?',
    choices: shuffle([...set]),
    answer: ans,
    explain: `The short hand points to ${h}, and the long hand shows :${String(m).padStart(2, '0')}. It's ${ans}!`
  };
}

function makePatternQ(seq, hideIdx, step) {
  const ans = seq[hideIdx];
  const shown = seq.map((n, i) => i === hideIdx ? '<span class="blank">?</span>' : n).join(', ');
  return {
    html: `<div class="prompt">${shown}</div><div class="caption">What number is missing?</div>`,
    speak: 'What number is missing in the pattern?',
    choices: numberChoices(ans, Math.max(2, step + 1), 0),
    answer: String(ans),
    explain: `The numbers go up by ${step} each time.`
  };
}

// ===== Dynamic Math Generators =====

const MathGen = {
  bonds(level) {
    const whole = level === 1 ? pick([5, 6, 7, 8, 9, 10]) : level === 2 ? pick([10, 12, 15, 20]) : pick([20, 30, 50, 100]);
    const step = whole === 100 ? pick([5, 10]) : whole >= 30 ? 5 : 1;
    const partA = rand(1, Math.floor(whole / step) - 1) * step;
    const missing = pick(['partB', 'partA', level === 1 ? 'partB' : 'whole']);
    return makeBondQ(whole, partA, missing);
  },

  counting(level) {
    const max = [10, 15, 20][level - 1];
    const n = rand(2, max);
    const e = pick(THINGS);
    return {
      html: `<div class="prompt">How many?</div>${group(e, n)}`,
      speak: 'How many do you see? Count them!',
      choices: numberChoices(n, 2, 1),
      answer: String(n),
      explain: `There are ${n}. Touch each one as you count!`
    };
  },

  addition(level) {
    let a, b;
    if (level === 1) { a = rand(1, 7); b = rand(1, 7); }
    else if (level === 2) { a = rand(4, 25); b = rand(3, 25); }
    else { a = rand(15, 60); b = rand(10, 40); }
    return makeAddQ(a, b, 'auto');
  },

  subtraction(level) {
    // Visual subtraction across 1 through 100!
    let a, b;
    if (level === 1) { a = rand(3, 12); b = rand(1, a - 1); }
    else if (level === 2) { a = rand(15, 50); b = rand(1, a - 2); }
    else { a = rand(40, 100); b = rand(5, a - 5); }
    return makeSubQ(a, b);
  },

  multiplication(level) {
    // Visual multiplication 1 through 10 × 1 through 10
    let a, b;
    if (level === 1) { a = rand(1, 5); b = rand(1, 5); }
    else if (level === 2) { a = rand(1, 7); b = rand(1, 10); }
    else { a = rand(1, 10); b = rand(1, 10); }
    return makeMultQ(a, b);
  },

  division(level) {
    // Visual division by 1 through 10
    let divisor, quotient;
    if (level === 1) { divisor = rand(1, 4); quotient = rand(1, 5); }
    else if (level === 2) { divisor = rand(1, 6); quotient = rand(2, 8); }
    else { divisor = rand(1, 10); quotient = rand(1, 10); }
    return makeDivQ(divisor, quotient);
  },

  oddEven(level) {
    const n = level === 1 ? rand(1, 12) : level === 2 ? rand(1, 20) : rand(11, 99);
    return makeOddEvenQ(n);
  },

  prime(level) {
    const pool = level === 1
      ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
      : level === 2
        ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
        : [2, 3, 5, 7, 9, 11, 12, 13, 15, 17, 18, 19, 21, 23, 25, 27, 29, 30];
    return makePrimeQ(pick(pool));
  },

  placeValue(level) {
    const n = level === 1 ? rand(11, 39) : level === 2 ? rand(20, 79) : rand(40, 99);
    return makePlaceValueQ(n);
  },

  compare(level) {
    const max = [15, 60, 100][level - 1];
    let a = rand(1, max), b = rand(1, max);
    if (Math.random() < 0.15) b = a;
    const ans = a > b ? '>' : a < b ? '<' : '=';
    const word = { '>': 'is bigger than', '<': 'is smaller than', '=': 'is equal to' }[ans];
    return {
      html: `<div class="prompt">${a} <span class="blank">?</span> ${b}</div><div class="caption">🐊 The crocodile mouth eats the bigger number!</div>`,
      speak: `Which sign goes between ${a} and ${b}?`,
      choices: ['>', '<', '='],
      answer: ans,
      explain: `${a} ${word} ${b}, so the sign is ${ans}.`
    };
  },

  shapes(level) {
    const pool = level === 1 ? SHAPES_DATA.slice(0, 4) : SHAPES_DATA;
    const s = pick(pool);
    return makeShapeQ(s.name, level === 3 && s.sides > 2 && s.name !== 'Star');
  },

  patterns(level) {
    const step = level === 1 ? pick([1, 2]) : level === 2 ? pick([2, 5, 10]) : pick([3, 4, 5, 10]);
    const start = level === 1 ? rand(0, 6) : rand(0, 15) * (level === 3 ? 1 : step);
    const seq = Array.from({ length: 5 }, (_, i) => start + i * step);
    return makePatternQ(seq, level === 1 ? 4 : rand(1, 4), step);
  },

  time(level) {
    const h = rand(1, 12);
    const m = level === 1 ? 0 : level === 2 ? pick([0, 30]) : pick([0, 15, 30, 45]);
    return makeTimeQ(h, m);
  },

  wordProblems(level) {
    const pool = GRADE_WORD_PROBLEMS.filter(w => w.lvl <= level);
    return makeWordQ(pick(pool.length ? pool : GRADE_WORD_PROBLEMS));
  },
};

const GRADE_WORD_PROBLEMS = [
  { lvl: 1, e: '🍎', q: 'Mia has 4 apples. Sam gives her 3 more. How many apples now?', a: 7, explain: '4 + 3 = 7 apples!' },
  { lvl: 1, e: '🦆', q: 'There are 8 ducks in a pond. 2 swim away. How many stay?', a: 6, explain: '8 − 2 = 6 ducks!' },
  { lvl: 1, e: '🎈', q: 'Leo has 5 red balloons and 5 blue balloons. How many in all?', a: 10, explain: '5 + 5 = 10 balloons!' },
  { lvl: 1, e: '🍪', q: 'Mom baked 9 cookies. You ate 4. How many are left?', a: 5, explain: '9 − 4 = 5 cookies!' },
  { lvl: 1, e: '🐦', q: '6 birds sit on a tree. 4 more land. How many birds are on the tree?', a: 10, explain: '6 + 4 = 10 birds!' },
  { lvl: 1, e: '🖍️', q: 'You need 10 crayons. You have 7. How many more do you need?', a: 3, explain: '7 + 3 = 10, so you need 3 more!' },
  { lvl: 2, e: '🍓', q: '3 bowls each have 4 strawberries. How many strawberries in total?', a: 12, explain: '3 × 4 = 12 strawberries!' },
  { lvl: 2, e: '🧁', q: '12 cupcakes are shared equally among 3 friends. How many each?', a: 4, explain: '12 ÷ 3 = 4 cupcakes each!' },
  { lvl: 2, e: '📚', q: 'Ana read 14 pages yesterday and 8 pages today. How many pages altogether?', a: 22, explain: '14 + 8 = 22 pages!' },
  { lvl: 2, e: '🚗', q: '25 toy cars are in a box. You take out 9. How many are still inside?', a: 16, explain: '25 − 9 = 16 toy cars!' },
  { lvl: 2, e: '🌸', q: '4 vases hold 5 flowers each. How many flowers in all?', a: 20, explain: '4 × 5 = 20 flowers!' },
  { lvl: 2, e: '⚽', q: '20 soccer balls are put into 4 equal bags. How many per bag?', a: 5, explain: '20 ÷ 4 = 5 soccer balls per bag!' },
  { lvl: 3, e: '🪙', q: 'A book costs 35 coins. You pay with 100 coins. What is your change?', a: 65, explain: '100 − 35 = 65 coins!' },
  { lvl: 3, e: '🍊', q: '6 crates have 7 oranges each. How many oranges altogether?', a: 42, explain: '6 × 7 = 42 oranges!' },
  { lvl: 3, e: '🎁', q: '56 stickers are shared equally among 8 kids. How many each?', a: 7, explain: '56 ÷ 8 = 7 stickers each!' },
  { lvl: 3, e: '🚌', q: 'A bus has 48 seats. 29 kids sit down. How many seats are empty?', a: 19, explain: '48 − 29 = 19 empty seats!' },
  { lvl: 3, e: '🌟', q: 'You earned 27 stars in Math and 36 stars in Science. Total stars?', a: 63, explain: '27 + 36 = 63 stars!' },
  { lvl: 3, e: '🍕', q: '9 boxes each have 8 pizza slices. How many slices in total?', a: 72, explain: '9 × 8 = 72 slices!' },
];

const MATH_TOPICS = [
  { id: 'bonds', name: 'Number Bonds', icon: '🔗', ages: 'Grades 1–2' },
  { id: 'addition', name: 'Visual Adding', icon: '➕', ages: 'Ten-frames & blocks' },
  { id: 'subtraction', name: 'Visual Subtract', icon: '➖', ages: '1 through 100' },
  { id: 'multiplication', name: 'Visual Multiply', icon: '✖️', ages: '1 through 10' },
  { id: 'division', name: 'Visual Divide', icon: '➗', ages: 'Share by 1–10' },
  { id: 'oddEven', name: 'Odd & Even', icon: '👯', ages: 'Buddy pairing' },
  { id: 'prime', name: 'Prime Numbers', icon: '💎', ages: 'Factor rectangles' },
  { id: 'placeValue', name: 'Tens & Ones', icon: '🧱', ages: 'Base-10 blocks' },
  { id: 'counting', name: 'Counting', icon: '🔢', ages: '1 to 20' },
  { id: 'wordProblems', name: 'Word Problems', icon: '📖', ages: 'Grades 1–2' },
  { id: 'compare', name: 'Bigger or Smaller', icon: '🐊', ages: '>  <  =' },
  { id: 'patterns', name: 'Number Patterns', icon: '🧩', ages: 'Skip counting' },
  { id: 'shapes', name: 'Shapes', icon: '🔷', ages: 'Names & sides' },
  { id: 'time', name: 'Telling Time', icon: '🕒', ages: 'Analog clocks' },
];
