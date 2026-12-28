// ===== Math — Age 12+ ONLY: Algebra, Analysis Skills & Step-by-Step Demonstrations =====
// Contains Easy (lvl 1), Medium (lvl 2), and Difficult (lvl 3) lessons and exercises.
// Every item includes explicit step-by-step worked demonstrations (steps: [...]).

const AGE12_LESSONS = [
  {
    id: 'a12-linear', icon: '⚖️', lvl: 1, title: 'Linear Equations (1-Step & 2-Step)',
    concept: 'An equation works like a balanced scale. Whatever you add, subtract, multiply, or divide on one side, do the exact same thing to the other side to isolate x.',
    why: 'Used to solve unknown prices, travel times, budgets, and science formulas.',
    demoProblem: '3x + 5 = 20',
    steps: [
      'Subtract 5 from both sides to isolate the term with x: 3x + 5 − 5 = 20 − 5 → 3x = 15',
      'Divide both sides by 3 to isolate x: 3x ÷ 3 = 15 ÷ 3 → x = 5',
      'Check your answer by substituting back: 3(5) + 5 = 15 + 5 = 20 ✓'
    ]
  },
  {
    id: 'a12-ineq', icon: '↔️', lvl: 2, title: 'Solving Inequalities (>  <  ≥  ≤)',
    concept: 'Inequalities compare values that are NOT necessarily equal. Golden Rule: when multiplying or dividing both sides by a NEGATIVE number, FLIP the inequality sign!',
    why: 'Essential for budgets ("spend at most $50"), safety limits, and programming conditions.',
    demoProblem: '−2x + 4 > 10',
    steps: [
      'Subtract 4 from both sides: −2x > 6',
      'Divide both sides by −2 AND flip the sign (> becomes <): x < −3',
      'Check with x = −4: −2(−4) + 4 = 8 + 4 = 12, and 12 > 10 ✓'
    ]
  },
  {
    id: 'a12-slope', icon: '📈', lvl: 2, title: 'Slope & Linear Functions (y = mx + b)',
    concept: 'In y = mx + b, m is the slope (rise ÷ run = rate of change) and b is the y-intercept (starting value where x = 0).',
    why: 'Describes speed, savings plans, electricity costs, ramps, and trend lines in data.',
    demoProblem: 'Find slope m through (1, 3) and (4, 15)',
    steps: [
      'Use the slope formula: m = (y₂ − y₁) ÷ (x₂ − x₁)',
      'Substitute coordinates: m = (15 − 3) ÷ (4 − 1) = 12 ÷ 3',
      'Simplify: m = 4 (y goes up by 4 for every 1 step right) ✓'
    ]
  },
  {
    id: 'a12-exp', icon: '🚀', lvl: 2, title: 'Exponents, Powers & Square Roots',
    concept: 'An exponent tells how many times to multiply the base by itself. When multiplying powers with the same base, ADD exponents; when dividing, SUBTRACT exponents.',
    why: 'Powers describe computer memory, compound interest, bacteria growth, and scientific notation.',
    demoProblem: 'Simplify (2³ × 2²) − √25',
    steps: [
      'Apply product rule for same base: 2³ × 2² = 2^(3+2) = 2⁵ = 32',
      'Evaluate the square root: √25 = 5 (since 5 × 5 = 25)',
      'Subtract: 32 − 5 = 27 ✓'
    ]
  },
  {
    id: 'a12-quad', icon: '🧮', lvl: 3, title: 'Factoring Quadratics (x² + bx + c)',
    concept: 'To factor x² + bx + c into (x + p)(x + q), find two numbers p and q that MULTIPLY to c and ADD to b.',
    why: 'Models projectile arcs (basketball shots), bridge arches, and maximizing rectangular area.',
    demoProblem: 'Factor x² + 7x + 12 = 0',
    steps: [
      'Find two numbers multiplying to 12 and adding to 7: 3 × 4 = 12 and 3 + 4 = 7',
      'Write factored form: (x + 3)(x + 4) = 0',
      'Set each factor to 0: x = −3 or x = −4. Check: (−3)² + 7(−3) + 12 = 9 − 21 + 12 = 0 ✓'
    ]
  },
  {
    id: 'a12-systems', icon: '🔀', lvl: 3, title: 'Systems of Equations (Substitution / Elimination)',
    concept: 'A system solves two equations with two unknowns (x and y) at the same time — the solution is where their two lines cross!',
    why: 'Compares two phone plans, mixes recipes, and balances engineering forces.',
    demoProblem: 'x + y = 10  and  x − y = 4',
    steps: [
      'Add the two equations together (y cancels out!): (x + y) + (x − y) = 10 + 4 → 2x = 14',
      'Divide by 2: x = 7',
      'Substitute x = 7 into x + y = 10 → y = 3. Check: 7 − 3 = 4 ✓'
    ]
  },
  {
    id: 'a12-analysis', icon: '📊', lvl: 2, title: 'Data Analysis (Mean, Median, Mode, Range)',
    concept: 'Mean = average (sum ÷ count), Median = middle sorted value, Mode = most frequent, Range = max − min.',
    why: 'Helps detect outliers, compare test scores, read news charts critically, and spot misleading averages.',
    demoProblem: 'Analyze: 4, 8, 6, 12, 10',
    steps: [
      'Sort ascending: 4, 6, 8, 10, 12',
      'Mean = (4 + 6 + 8 + 10 + 12) ÷ 5 = 40 ÷ 5 = 8',
      'Median = middle number = 8; Range = 12 − 4 = 8 ✓'
    ]
  },
  {
    id: 'a12-proof', icon: '🔎', lvl: 3, title: 'Analytical Error-Spotting & Proof Logic',
    concept: 'Strong mathematicians verify every algebraic step instead of trusting the final answer blindly — checking distribution, signs, and inverse operations.',
    why: 'Builds critical thinking for coding, debugging, finance, law, and scientific research.',
    demoProblem: 'Spot the error: 2(x + 3) = 2x + 3',
    steps: [
      'Check the distributive law: a(b + c) = ab + ac',
      '2 must multiply BOTH x AND 3: 2·x + 2·3 = 2x + 6 (NOT 2x + 3!)',
      'Verify with x = 1: 2(1+3) = 8, and 2(1)+6 = 8 ✓'
    ]
  },
];

// ===== Age 12+ Exercises organized by Difficulty (1 = Easy, 2 = Medium, 3 = Difficult) =====
const AGE12_EXERCISES = [
  // ----- EASY (Level 1) -----
  { lvl: 1, tag: 'Algebra', q: 'Solve for x:  x + 12 = 27', c: ['15', '39', '14', '16'], steps: ['Subtract 12 from both sides: x = 27 − 12', 'Calculate: x = 15', 'Check: 15 + 12 = 27 ✓'] },
  { lvl: 1, tag: 'Algebra', q: 'Solve for x:  5x = 45', c: ['9', '8', '40', '50'], steps: ['Divide both sides by 5: x = 45 ÷ 5', 'Calculate: x = 9', 'Check: 5 × 9 = 45 ✓'] },
  { lvl: 1, tag: 'Algebra', q: 'Solve for x:  2x + 4 = 18', c: ['7', '11', '6', '9'], steps: ['Subtract 4 from both sides: 2x = 14', 'Divide both sides by 2: x = 7', 'Check: 2(7) + 4 = 18 ✓'] },
  { lvl: 1, tag: 'Algebra', q: 'Evaluate 3x − 2 when x = 5', c: ['13', '17', '15', '10'], steps: ['Substitute x = 5: 3(5) − 2', 'Multiply first: 15 − 2', 'Subtract: 13 ✓'] },
  { lvl: 1, tag: 'Algebra', q: 'Combine like terms:  4x + 3x − 2x', c: ['5x', '9x', '6x', '5'], steps: ['Group the coefficients of x: (4 + 3 − 2)x', 'Calculate: 7 − 2 = 5', 'Attach x: 5x ✓'] },
  { lvl: 1, tag: 'Powers', q: 'Evaluate:  4² + √9', c: ['19', '11', '25', '16'], steps: ['Square 4: 4 × 4 = 16', 'Take square root: √9 = 3', 'Add: 16 + 3 = 19 ✓'] },
  { lvl: 1, tag: 'Analysis', q: 'Find the MEAN (average) of: 6, 8, 10', c: ['8', '9', '24', '7'], steps: ['Add all numbers: 6 + 8 + 10 = 24', 'Count how many numbers: 3', 'Divide sum by count: 24 ÷ 3 = 8 ✓'] },
  { lvl: 1, tag: 'Analysis', q: 'Find the RANGE of: 3, 14, 9, 5', c: ['11', '9', '14', '6'], steps: ['Identify maximum (14) and minimum (3)', 'Range = max − min = 14 − 3', 'Answer: 11 ✓'] },
  { lvl: 1, tag: 'Ratio', q: 'If 3 notebooks cost $12, how much do 5 notebooks cost?', c: ['$20', '$15', '$18', '$24'], steps: ['Find unit rate: $12 ÷ 3 = $4 per notebook', 'Multiply by 5: 5 × $4 = $20', 'Check ratio: 3:12 = 5:20 ✓'] },
  { lvl: 1, tag: 'Logic', q: 'What is the next term in: 2, 6, 18, 54, ?', c: ['162', '108', '72', '154'], steps: ['Look at the ratio between terms: 6÷2 = 3, 18÷6 = 3', 'Rule: multiply previous term by 3', '54 × 3 = 162 ✓'] },

  // ----- MEDIUM (Level 2) -----
  { lvl: 2, tag: 'Algebra', q: 'Solve for x:  4x − 7 = 2x + 9', c: ['8', '1', '16', '4'], steps: ['Subtract 2x from both sides: 2x − 7 = 9', 'Add 7 to both sides: 2x = 16', 'Divide by 2: x = 8. Check: 4(8)−7 = 25 and 2(8)+9 = 25 ✓'] },
  { lvl: 2, tag: 'Distribute', q: 'Expand and solve:  3(x − 2) = 21', c: ['9', '7', '5', '11'], steps: ['Divide both sides by 3: x − 2 = 7', 'Add 2 to both sides: x = 9', 'Check: 3(9 − 2) = 3(7) = 21 ✓'] },
  { lvl: 2, tag: 'Slope', q: 'Find slope m between (2, 4) and (6, 16)', c: ['3', '4', '12', '2'], steps: ['Formula: m = (y₂ − y₁) ÷ (x₂ − x₁)', 'Substitute: (16 − 4) ÷ (6 − 2) = 12 ÷ 4', 'Simplify: m = 3 ✓'] },
  { lvl: 2, tag: 'Function', q: 'If f(x) = 2x² − 3, find f(4)', c: ['29', '13', '32', '61'], steps: ['Substitute x = 4: 2(4)² − 3', 'Exponents first: 4² = 16 → 2(16) − 3 = 32 − 3', 'Subtract: 29 ✓'] },
  { lvl: 2, tag: 'Inequality', q: 'Solve:  −3x ≥ 15', c: ['x ≤ −5', 'x ≥ −5', 'x ≥ 5', 'x ≤ 5'], steps: ['Divide both sides by −3', 'FLIP the sign because we divided by a negative: ≥ becomes ≤', 'Result: x ≤ −5. Check with x = −6: −3(−6) = 18 ≥ 15 ✓'] },
  { lvl: 2, tag: 'Powers', q: 'Simplify:  2⁵ ÷ 2²', c: ['8', '4', '16', '32'], steps: ['Quotient rule: subtract exponents with same base', '2^(5 − 2) = 2³', 'Evaluate: 2 × 2 × 2 = 8 ✓'] },
  { lvl: 2, tag: 'Analysis', q: 'Find the MEDIAN of: 18, 4, 11, 25, 7', c: ['11', '13', '18', '7'], steps: ['Sort from least to greatest: 4, 7, 11, 18, 25', 'Pick the exact middle (3rd of 5) value', 'Median = 11 ✓'] },
  { lvl: 2, tag: 'Probability', q: 'A bag has 3 red, 5 blue, and 2 green marbles. P(blue)?', c: ['50% (1/2)', '30%', '20%', '5%'], steps: ['Count total marbles: 3 + 5 + 2 = 10', 'Favorable blue marbles: 5', 'Probability = 5/10 = 1/2 = 50% ✓'] },
  { lvl: 2, tag: 'Analysis', q: 'Spot the error: 5 − 2(x + 1) = 5 − 2x + 2. Correct form?', c: ['3 − 2x', '7 − 2x', '3x + 3', '5 − 2x'], steps: ['Distribute −2 to BOTH terms: −2(x) + (−2)(1) = −2x − 2', 'Combine constants: 5 − 2 − 2x = 3 − 2x', 'Check with x = 2: 5−2(3) = −1, and 3−4 = −1 ✓'] },
  { lvl: 2, tag: 'Percent', q: 'A $60 jacket drops by 25%, then tax adds 10%. Final price?', c: ['$49.50', '$45.00', '$51.00', '$54.00'], steps: ['Discount: 25% of $60 = $15 → $60 − $15 = $45', 'Tax: 10% of $45 = $4.50', 'Final price: $45 + $4.50 = $49.50 ✓'] },

  // ----- DIFFICULT (Level 3) -----
  { lvl: 3, tag: 'Quadratic', q: 'Solve:  x² − 5x + 6 = 0  (pick the larger root)', c: ['3', '2', '6', '5'], steps: ['Find two numbers multiplying to +6 and adding to −5: (−2) and (−3)', 'Factor: (x − 2)(x − 3) = 0', 'Roots: x = 2 or x = 3. Larger root = 3 ✓'] },
  { lvl: 3, tag: 'Systems', q: 'Solve system:  x + y = 14  and  x − y = 6. What is x?', c: ['10', '4', '8', '12'], steps: ['Add both equations: (x + y) + (x − y) = 14 + 6 → 2x = 20', 'Divide by 2: x = 10', 'Then y = 4. Check: 10 + 4 = 14 and 10 − 4 = 6 ✓'] },
  { lvl: 3, tag: 'Systems', q: 'Solve:  y = 2x + 1  and  y = x + 5. Find y.', c: ['9', '4', '7', '11'], steps: ['Set expressions equal: 2x + 1 = x + 5', 'Subtract x and 1: x = 4', 'Substitute back: y = 4 + 5 = 9. Check: 2(4)+1 = 9 ✓'] },
  { lvl: 3, tag: 'Exponents', q: 'Solve for x:  3^(x + 1) = 81', c: ['3', '4', '2', '5'], steps: ['Rewrite 81 as a power of 3: 3⁴ = 81', 'Set exponents equal: x + 1 = 4', 'Subtract 1: x = 3 ✓'] },
  { lvl: 3, tag: 'Analysis', q: 'A class average on 4 tests is 85. After a 5th test, average is 88. 5th score?', c: ['100', '92', '95', '96'], steps: ['Total of first 4 tests: 4 × 85 = 340', 'Total needed for 5 tests averaging 88: 5 × 88 = 440', '5th test score = 440 − 340 = 100 ✓'] },
  { lvl: 3, tag: 'Quadratic', q: 'Find the vertex x-value of  y = x² − 8x + 12', c: ['4', '−4', '8', '12'], steps: ['Use axis-of-symmetry formula: x = −b ÷ (2a)', 'Here a = 1, b = −8 → x = −(−8) ÷ (2×1) = 8 ÷ 2', 'Vertex x = 4 (at y = 16 − 32 + 12 = −4) ✓'] },
  { lvl: 3, tag: 'Geometry', q: 'Right triangle legs are 6 cm and 8 cm. Hypotenuse?', c: ['10 cm', '14 cm', '12 cm', '9 cm'], steps: ['Pythagorean Theorem: a² + b² = c²', 'Compute: 6² + 8² = 36 + 64 = 100', 'Take square root: c = √100 = 10 cm ✓'] },
  { lvl: 3, tag: 'Logic', q: 'Two numbers sum to 25 and their difference is 7. Smaller number?', c: ['9', '16', '11', '8'], steps: ['Write equations: a + b = 25 and a − b = 7', 'Add them: 2a = 32 → a = 16', 'Find b: 25 − 16 = 9. Check: 16 − 9 = 7 ✓'] },
  { lvl: 3, tag: 'Probability', q: 'Flip a fair coin 3 times. Probability of ALL 3 heads?', c: ['1/8 (12.5%)', '1/6', '1/4', '3/8'], steps: ['Each independent flip has P(H) = 1/2', 'Multiply probabilities: 1/2 × 1/2 × 1/2', 'Result: 1/8 = 12.5% ✓'] },
  { lvl: 3, tag: 'Proof', q: 'If 2x + 3y = 18 and x = 3, what is y?', c: ['4', '3', '5', '6'], steps: ['Substitute x = 3: 2(3) + 3y = 18 → 6 + 3y = 18', 'Subtract 6: 3y = 12', 'Divide by 3: y = 4. Check: 6 + 12 = 18 ✓'] },
];

// Dynamic Age 12+ Generator respecting Easy (1), Medium (2), Difficult (3)
function makeAge12Question(level = 2) {
  const pool = AGE12_EXERCISES.filter(e => e.lvl === level);
  const item = pick(pool.length ? pool : AGE12_EXERCISES);
  const stepsHtml = `<ol class="step-demo">${item.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>`;
  return {
    html: `<span class="a12-tag">${esc(item.tag)} · ${level === 1 ? 'Easy' : level === 2 ? 'Medium' : 'Difficult'}</span>
      <div class="prompt long">${esc(item.q)}</div>
      <details class="step-peek"><summary>🔍 Peek at Step-by-Step Hint</summary><div class="step-body">${esc(item.steps[0])}</div></details>`,
    speak: item.q,
    choices: shuffle(item.c),
    answer: item.c[0],
    explain: item.steps.join(' → '),
    stepsHtml
  };
}
