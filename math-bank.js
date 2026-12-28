// ===== 120 Curated Grade 1 & 2 Math Exercises (12 Packs × 10 Exercises) =====
// Each pack has an id, title, icon, badge, and 10 distinct visual exercises.

const MATH_PACKS = [
  {
    id: 'p1-bonds10', title: 'Number Bonds to 10', icon: '🔗', tag: 'Grade 1',
    items: [
      () => makeBondQ(5, 2, 'partB'),
      () => makeBondQ(5, 4, 'partA'),
      () => makeBondQ(6, 3, 'partB'),
      () => makeBondQ(7, 2, 'partB'),
      () => makeBondQ(8, 5, 'partA'),
      () => makeBondQ(9, 4, 'partB'),
      () => makeBondQ(10, 6, 'partB'),
      () => makeBondQ(10, 3, 'partA'),
      () => makeBondQ(10, 7, 'whole'),
      () => makeBondQ(10, 5, 'partB'),
    ]
  },
  {
    id: 'p2-bonds20', title: 'Bonds to 20 & 100', icon: '🧩', tag: 'Grades 1–2',
    items: [
      () => makeBondQ(12, 7, 'partB'),
      () => makeBondQ(14, 6, 'partA'),
      () => makeBondQ(15, 8, 'partB'),
      () => makeBondQ(16, 9, 'whole'),
      () => makeBondQ(18, 11, 'partB'),
      () => makeBondQ(20, 13, 'partB'),
      () => makeBondQ(20, 8, 'partA'),
      () => makeBondQ(50, 30, 'partB'),
      () => makeBondQ(100, 40, 'partB'),
      () => makeBondQ(100, 25, 'partA'),
    ]
  },
  {
    id: 'p3-add', title: 'Visual Addition', icon: '➕', tag: 'Grades 1–2',
    items: [
      () => makeAddQ(3, 4, 'group'),
      () => makeAddQ(5, 3, 'tenframe'),
      () => makeAddQ(6, 4, 'tenframe'),
      () => makeAddQ(7, 5, 'tenframe'),
      () => makeAddQ(8, 6, 'tenframe'),
      () => makeAddQ(9, 7, 'tenframe'),
      () => makeAddQ(12, 15, 'blocks'),
      () => makeAddQ(24, 13, 'blocks'),
      () => makeAddQ(36, 22, 'blocks'),
      () => makeAddQ(45, 34, 'blocks'),
    ]
  },
  {
    id: 'p4-sub20', title: 'Visual Subtract (1–20)', icon: '➖', tag: 'Grade 1',
    items: [
      () => makeSubQ(5, 2),
      () => makeSubQ(7, 3),
      () => makeSubQ(8, 5),
      () => makeSubQ(9, 4),
      () => makeSubQ(10, 6),
      () => makeSubQ(12, 5),
      () => makeSubQ(14, 4),
      () => makeSubQ(16, 7),
      () => makeSubQ(18, 9),
      () => makeSubQ(20, 8),
    ]
  },
  {
    id: 'p5-sub100', title: 'Visual Subtract (to 100)', icon: '🧱', tag: 'Grade 2',
    items: [
      () => makeSubQ(35, 12),
      () => makeSubQ(48, 23),
      () => makeSubQ(57, 14),
      () => makeSubQ(64, 31),
      () => makeSubQ(79, 45),
      () => makeSubQ(42, 17),
      () => makeSubQ(61, 26),
      () => makeSubQ(85, 38),
      () => makeSubQ(90, 44),
      () => makeSubQ(100, 35),
    ]
  },
  {
    id: 'p6-mult-a', title: 'Visual Multiply (×1 to ×5)', icon: '✖️', tag: 'Arrays',
    items: [
      () => makeMultQ(1, 7),
      () => makeMultQ(2, 4),
      () => makeMultQ(2, 8),
      () => makeMultQ(3, 3),
      () => makeMultQ(3, 6),
      () => makeMultQ(4, 2),
      () => makeMultQ(4, 5),
      () => makeMultQ(5, 3),
      () => makeMultQ(5, 7),
      () => makeMultQ(5, 10),
    ]
  },
  {
    id: 'p7-mult-b', title: 'Visual Multiply (×6 to ×10)', icon: '🌟', tag: '1 to 10',
    items: [
      () => makeMultQ(6, 2),
      () => makeMultQ(6, 4),
      () => makeMultQ(6, 7),
      () => makeMultQ(7, 3),
      () => makeMultQ(7, 5),
      () => makeMultQ(8, 4),
      () => makeMultQ(8, 6),
      () => makeMultQ(9, 3),
      () => makeMultQ(9, 8),
      () => makeMultQ(10, 9),
    ]
  },
  {
    id: 'p8-div-a', title: 'Visual Divide (÷1 to ÷5)', icon: '➗', tag: 'Equal Sharing',
    items: [
      () => makeDivQ(1, 6),
      () => makeDivQ(2, 4),
      () => makeDivQ(2, 7),
      () => makeDivQ(3, 3),
      () => makeDivQ(3, 5),
      () => makeDivQ(4, 2),
      () => makeDivQ(4, 6),
      () => makeDivQ(5, 2),
      () => makeDivQ(5, 4),
      () => makeDivQ(5, 7),
    ]
  },
  {
    id: 'p9-div-b', title: 'Visual Divide (÷6 to ÷10)', icon: '🧺', tag: 'Equal Sharing',
    items: [
      () => makeDivQ(6, 2),
      () => makeDivQ(6, 4),
      () => makeDivQ(7, 3),
      () => makeDivQ(7, 5),
      () => makeDivQ(8, 2),
      () => makeDivQ(8, 4),
      () => makeDivQ(9, 2),
      () => makeDivQ(9, 3),
      () => makeDivQ(10, 3),
      () => makeDivQ(10, 6),
    ]
  },
  {
    id: 'p10-oddeven', title: 'Odd & Even Numbers', icon: '👯', tag: 'Buddy Pairs',
    items: [
      () => makeOddEvenQ(2),
      () => makeOddEvenQ(3),
      () => makeOddEvenQ(6),
      () => makeOddEvenQ(7),
      () => makeOddEvenQ(10),
      () => makeOddEvenQ(13),
      () => makeOddEvenQ(16),
      () => makeOddEvenQ(19),
      () => makeOddEvenQ(42),
      () => makeOddEvenQ(75),
    ]
  },
  {
    id: 'p11-prime', title: 'Prime & Composite', icon: '💎', tag: 'Factor Arrays',
    items: [
      () => makePrimeQ(2),
      () => makePrimeQ(4),
      () => makePrimeQ(5),
      () => makePrimeQ(6),
      () => makePrimeQ(7),
      () => makePrimeQ(9),
      () => makePrimeQ(11),
      () => makePrimeQ(12),
      () => makePrimeQ(13),
      () => makePrimeQ(15),
    ]
  },
  {
    id: 'p12-mixed', title: 'Place Value, Time & Stories', icon: '🏆', tag: 'Grades 1–2',
    items: [
      () => makePlaceValueQ(24),
      () => makePlaceValueQ(57),
      () => makePlaceValueQ(83),
      () => makePatternQ([2, 4, 6, 8, 10], 3, 2),
      () => makePatternQ([10, 20, 30, 40, 50], 2, 10),
      () => makeShapeQ('Hexagon', true),
      () => makeTimeQ(3, 0),
      () => makeTimeQ(7, 30),
      () => makeWordQ(GRADE_WORD_PROBLEMS[0]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[7]),
    ]
  },
  {
    id: 'p13-words', title: 'Real-Life Word Problems', icon: '📖', tag: 'Grades 1–2',
    items: [
      () => makeWordQ(GRADE_WORD_PROBLEMS[1]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[2]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[3]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[4]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[5]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[6]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[8]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[9]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[10]),
      () => makeWordQ(GRADE_WORD_PROBLEMS[12]),
    ]
  },
  {
    id: 'p14-patcomp', title: 'Patterns & Compare', icon: '🐊', tag: '>  <  =  & Skip',
    items: [
      () => makePatternQ([5, 10, 15, 20, 25], 2, 5),
      () => makePatternQ([3, 6, 9, 12, 15], 4, 3),
      () => makePatternQ([4, 8, 12, 16, 20], 1, 4),
      () => makePatternQ([20, 30, 40, 50, 60], 3, 10),
      () => makePatternQ([1, 3, 5, 7, 9], 4, 2),
      () => ({ html: '<div class="prompt">18 <span class="blank">?</span> 25</div><div class="caption">🐊 The crocodile mouth eats the bigger number!</div>', speak: 'Which sign goes between 18 and 25?', choices: ['>', '<', '='], answer: '<', explain: '18 is smaller than 25, so the sign is <.' }),
      () => ({ html: '<div class="prompt">64 <span class="blank">?</span> 46</div><div class="caption">🐊 Compare the tens digit first!</div>', speak: 'Which sign goes between 64 and 46?', choices: ['>', '<', '='], answer: '>', explain: '64 has 6 tens and 46 has 4 tens, so 64 > 46.' }),
      () => ({ html: '<div class="prompt">50 <span class="blank">?</span> 50</div><div class="caption">🐊 Same value on both sides!</div>', speak: 'Which sign goes between 50 and 50?', choices: ['>', '<', '='], answer: '=', explain: 'Both numbers are equal, so the sign is =.' }),
      () => ({ html: '<div class="prompt">89 <span class="blank">?</span> 98</div><div class="caption">🐊 Watch the order of the digits!</div>', speak: 'Which sign goes between 89 and 98?', choices: ['>', '<', '='], answer: '<', explain: '89 is smaller than 98, so 89 < 98.' }),
      () => ({ html: '<div class="prompt">73 <span class="blank">?</span> 37</div><div class="caption">🐊 Which number is bigger?</div>', speak: 'Which sign goes between 73 and 37?', choices: ['>', '<', '='], answer: '>', explain: '73 is bigger than 37, so 73 > 37.' }),
    ]
  },
  {
    id: 'p15-shapetime', title: 'Shapes & Telling Time', icon: '🕒', tag: 'Geometry & Clocks',
    items: [
      () => makeShapeQ('Triangle', false),
      () => makeShapeQ('Pentagon', true),
      () => makeShapeQ('Rectangle', false),
      () => makeShapeQ('Circle', false),
      () => makeShapeQ('Square', true),
      () => makeTimeQ(1, 0),
      () => makeTimeQ(4, 30),
      () => makeTimeQ(9, 15),
      () => makeTimeQ(11, 45),
      () => makeTimeQ(6, 30),
    ]
  },
];

// Assign stable exercise IDs ex-1 .. ex-210 (extended in grades3to6.js)
let TOTAL_BANK_EXERCISES = MATH_PACKS.reduce((sum, p, pi) => {
  p.offset = sum;
  p.exIds = p.items.map((_, ii) => `ex-${sum + ii + 1}`);
  return sum + p.items.length;
}, 0);
