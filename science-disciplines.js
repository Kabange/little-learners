// ===== 6 Scientific Disciplines — 200 Lessons & Quizzes Each (1,200 Total!) =====
// Disciplines: Biology, Chemistry, Physics, Astronomy, Earth Science, Robotics
// Each item: { id, n, title, lesson, q, c: [answer, d1, d2, d3], fact, grade, icon }

function sciShuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildItems(id, icon, target, seedFacts, extraBuilder) {
  const out = [];
  const usedQ = new Set();

  // First add every curated conceptual lesson & quiz item
  for (const f of seedFacts) {
    if (out.length >= target) break;
    if (usedQ.has(f.q)) continue;
    usedQ.add(f.q);
    out.push({
      id: `${id}-${out.length + 1}`,
      n: out.length + 1,
      icon: f.e || icon,
      title: f.title,
      lesson: f.lesson,
      q: f.q,
      c: f.c,
      fact: f.fact || f.lesson,
      grade: f.g || '3–6'
    });
  }

  // Then fill to exact target (200) with structured, accurate factual/numerical exercises
  const extras = extraBuilder();
  for (const f of extras) {
    if (out.length >= target) break;
    if (usedQ.has(f.q)) continue;
    usedQ.add(f.q);
    out.push({
      id: `${id}-${out.length + 1}`,
      n: out.length + 1,
      icon: f.e || icon,
      title: f.title,
      lesson: f.lesson,
      q: f.q,
      c: f.c,
      fact: f.fact || f.lesson,
      grade: f.g || '3–6'
    });
  }
  return out;
}

// ---------- 1. BIOLOGY (200 lessons & quizzes) ----------
const BIO_ORGANISMS = [
  ['Lion', 'Mammal', 'Savanna', 'Carnivore', 'Roars and lives in family prides'],
  ['Cow', 'Mammal', 'Farm / Grassland', 'Herbivore', 'Chews cud and gives milk'],
  ['Whale', 'Mammal', 'Ocean', 'Carnivore', 'Breathes air through a blowhole'],
  ['Bat', 'Mammal', 'Caves / Forests', 'Omnivore', 'Only mammal capable of true powered flight'],
  ['Dolphin', 'Mammal', 'Ocean', 'Carnivore', 'Uses echolocation clicks to navigate'],
  ['Polar Bear', 'Mammal', 'Arctic', 'Carnivore', 'Protected by thick fur and blubber'],
  ['Giraffe', 'Mammal', 'Savanna', 'Herbivore', 'Longest neck of any land animal'],
  ['Elephant', 'Mammal', 'Savanna / Forest', 'Herbivore', 'Largest land mammal on Earth'],
  ['Penguin', 'Bird', 'Antarctica', 'Carnivore', 'Flightless bird that swims like a torpedo'],
  ['Eagle', 'Bird', 'Mountains', 'Carnivore', 'Keen eyesight spots prey from far away'],
  ['Owl', 'Bird', 'Forests', 'Carnivore', 'Nocturnal hunter with silent feathers'],
  ['Hummingbird', 'Bird', 'Gardens / Forests', 'Herbivore', 'Only bird able to fly backward'],
  ['Ostrich', 'Bird', 'Savanna', 'Omnivore', 'Fastest running bird and largest egg'],
  ['Frog', 'Amphibian', 'Pond / Wetland', 'Carnivore', 'Starts life as a gill-breathing tadpole'],
  ['Salamander', 'Amphibian', 'Damp Forest', 'Carnivore', 'Can regrow lost tails and limbs'],
  ['Turtle', 'Reptile', 'Ocean / Pond / Land', 'Omnivore', 'Hard shell attached to its spine'],
  ['Chameleon', 'Reptile', 'Rainforest', 'Carnivore', 'Changes skin colors and moves eyes independently'],
  ['Crocodile', 'Reptile', 'River / Swamp', 'Carnivore', 'Cold-blooded predator with strong jaws'],
  ['Gecko', 'Reptile', 'Warm Climates', 'Carnivore', 'Tiny toe pads stick to walls'],
  ['Salmon', 'Fish', 'River / Ocean', 'Carnivore', 'Swims upstream to lay eggs'],
  ['Shark', 'Fish', 'Ocean', 'Carnivore', 'Skeleton made of flexible cartilage'],
  ['Clownfish', 'Fish', 'Coral Reef', 'Omnivore', 'Lives safely among sea anemone tentacles'],
  ['Seahorse', 'Fish', 'Coral Reef', 'Carnivore', 'Male seahorses carry the babies'],
  ['Honeybee', 'Insect', 'Meadow', 'Herbivore', 'Pollinates flowers and makes honey'],
  ['Butterfly', 'Insect', 'Gardens', 'Herbivore', 'Undergoes metamorphosis from caterpillar'],
  ['Ant', 'Insect', 'Soil / Forest', 'Omnivore', 'Lives in organized colonies'],
  ['Ladybug', 'Insect', 'Gardens', 'Carnivore', 'Eats tiny plant pests called aphids'],
  ['Spider', 'Arachnid', 'Everywhere', 'Carnivore', 'Has 8 legs and spins silk webs'],
  ['Octopus', 'Mollusk', 'Ocean', 'Carnivore', 'Has 8 arms, 3 hearts, and blue blood'],
  ['Oak Tree', 'Plant', 'Forest', 'Producer', 'Produces acorns and deep roots'],
  ['Sunflower', 'Plant', 'Meadow', 'Producer', 'Tracks sunlight with its bright petals'],
  ['Cactus', 'Plant', 'Desert', 'Producer', 'Stores water inside thick waxy stems'],
  ['Mushroom', 'Fungus', 'Forest Floor', 'Decomposer', 'Recycles nutrients from dead wood'],
  ['Yeast', 'Fungus', 'Warm Moist Places', 'Decomposer', 'Helps bread dough rise using CO2 bubbles'],
  ['Kelp', 'Algae', 'Ocean Forest', 'Producer', 'Grows rapidly under coastal water'],
];

const BIO_PARTS = [
  ['Nucleus', 'cell', 'Acts as the control center holding DNA instructions'],
  ['Mitochondria', 'cell', 'Releases usable energy from food (powerhouse)'],
  ['Cell Membrane', 'cell', 'Controls what enters and leaves the cell'],
  ['Chloroplast', 'plant cell', 'Captures sunlight to run photosynthesis'],
  ['Cell Wall', 'plant cell', 'Strong outer layer giving plants rigid shape'],
  ['Vacuole', 'cell', 'Storage sac holding water and nutrients'],
  ['Cytoplasm', 'cell', 'Jelly-like fluid holding cell organelles'],
  ['Heart', 'circulatory system', 'Pumps oxygen-rich blood around the body'],
  ['Lungs', 'respiratory system', 'Absorb oxygen from air and exhale CO2'],
  ['Brain', 'nervous system', 'Processes thoughts, memory, senses, and movement'],
  ['Stomach', 'digestive system', 'Churns food with acid to break it down'],
  ['Liver', 'digestive system', 'Filters blood and helps process nutrients'],
  ['Kidneys', 'urinary system', 'Clean waste and extra water from blood'],
  ['Skull', 'skeletal system', 'Hard bone helmet protecting the brain'],
  ['Ribcage', 'skeletal system', 'Protects the heart and lungs'],
  ['Spine', 'skeletal system', 'Supports posture and guards the spinal cord'],
  ['Roots', 'plant', 'Anchor the plant and absorb water and minerals'],
  ['Stem', 'plant', 'Carries water up and food down the plant'],
  ['Leaves', 'plant', 'Capture sunlight to make sugar via photosynthesis'],
  ['Flower', 'plant', 'Produces seeds after pollination'],
];

const BIO_ITEMS = buildItems('bio', '🧬', 200, [
  { title: 'What Is a Cell?', g: '3–6', lesson: 'Cells are the tiniest living building blocks of all plants, animals, and microbes.', q: 'What is the basic living unit of all organisms?', c: ['Cell', 'Atom', 'Crystal', 'Rock'], fact: 'An adult human has roughly 30 trillion cells!' },
  { title: 'Photosynthesis', g: '1–2', lesson: 'Green plants use sunlight, water, and carbon dioxide to create glucose (sugar) and release oxygen.', q: 'Which gas do plants release during photosynthesis?', c: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'], fact: 'Earth’s trees and ocean algae replenish the air we breathe.' },
  { title: 'DNA Blueprint', g: '3–6', lesson: 'DNA is a twisted-ladder molecule storing inherited instructions like eye color and height.', q: 'What molecule carries genetic instructions in living cells?', c: ['DNA', 'Salt', 'Water', 'Starch'], fact: 'Every person has a unique DNA pattern!' },
  { title: 'Producers vs. Consumers', g: '1–2', lesson: 'Producers make their own food using light; consumers must eat plants or animals.', q: 'In a food web, a rabbit that eats grass is a…', c: ['Consumer (Herbivore)', 'Producer', 'Decomposer', 'Mineral'], fact: 'Energy flows from the Sun → plants → animals.' },
  { title: 'Metamorphosis', g: '1–2', lesson: 'Some animals transform drastically as they grow: egg → caterpillar → chrysalis → butterfly.', q: 'What is the middle resting stage of a butterfly’s life cycle?', c: ['Chrysalis (Pupa)', 'Seed', 'Tadpole', 'Egg'], fact: 'Frogs also undergo metamorphosis from tadpole to adult.' },
  { title: 'Ecosystem Balance', g: '3–6', lesson: 'An ecosystem combines living organisms (biotic) with non-living factors (abiotic) like soil and water.', q: 'Which item in a pond is ABIOTIC (non-living)?', c: ['Sunlight', 'Frog', 'Water lily', 'Fish'], fact: 'Both living and non-living parts affect each other.' },
  { title: 'Warm vs. Cold-Blooded', g: '3–6', lesson: 'Mammals and birds keep steady internal body heat; reptiles and amphibians rely on the environment.', q: 'Which group is warm-blooded?', c: ['Birds', 'Reptiles', 'Fish', 'Insects'], fact: 'That is why lizards bask on warm rocks in the morning!' },
  { title: 'Vertebrates vs. Invertebrates', g: '3–6', lesson: 'Vertebrates have backbones; invertebrates (like spiders, crabs, worms) do not.', q: 'Which animal is an invertebrate (no backbone)?', c: ['Octopus', 'Dog', 'Frog', 'Eagle'], fact: 'Over 95% of all animal species on Earth are invertebrates!' },
  { title: 'Food Chain Decomposers', g: '3–6', lesson: 'Fungi, worms, and bacteria break down dead leaves and waste into fertile soil.', q: 'Why are decomposers vital to a forest?', c: ['They recycle nutrients into soil', 'They block sunlight', 'They freeze water', 'They stop rain'], fact: 'Without decomposers, forests would pile up with dead leaves!' },
  { title: 'Pollination', g: '1–2', lesson: 'Bees, butterflies, birds, and wind move pollen between flowers so fruits and seeds form.', q: 'What do bees accidentally transfer while sipping nectar?', c: ['Pollen', 'Bark', 'Soil', 'Pebbles'], fact: 'About 1 out of 3 bites of food depends on pollinators!' },
], () => {
  const arr = [];
  const groups = ['Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish', 'Insect', 'Arachnid', 'Mollusk', 'Plant', 'Fungus', 'Algae'];
  const diets = ['Herbivore', 'Carnivore', 'Omnivore', 'Producer', 'Decomposer'];
  const habitats = ['Ocean', 'Arctic', 'Desert', 'Savanna', 'Coral Reef', 'Rainforest', 'Forests', 'Pond / Wetland'];

  BIO_ORGANISMS.forEach(([name, grp, hab, diet, trait]) => {
    const gD = sciShuffle(groups.filter(x => x !== grp)).slice(0, 3);
    const dD = sciShuffle(diets.filter(x => x !== diet)).slice(0, 3);
    const hD = sciShuffle(habitats.filter(x => x !== hab)).slice(0, 3);
    arr.push({ title: `${name}: Classification`, e: '🐾', lesson: `${name} is classified as a ${grp.toLowerCase()}. Key fact: ${trait}.`, q: `Which biological group does the ${name} belong to?`, c: [grp, ...gD], g: '1–2' });
    arr.push({ title: `${name}: Nutrition Role`, e: '🍃', lesson: `In food webs, the ${name} acts as a ${diet.toLowerCase()} in its habitat (${hab}).`, q: `What is the feeding role of a ${name}?`, c: [diet, ...dD], g: '3–6' });
    arr.push({ title: `${name}: Habitat`, e: '🌍', lesson: `The ${name} is adapted to live in: ${hab}. ${trait}.`, q: `Where is the natural habitat of a ${name}?`, c: [hab, ...hD], g: '1–2' });
    arr.push({ title: `${name}: Adaptation`, e: '🔎', lesson: `${name} adaptation: ${trait}.`, q: `Which special feature matches the ${name}?`, c: [trait, 'Breathes only through tree bark', 'Has square metal gears', 'Grows strictly on Mars'], g: '3–6' });
  });
  BIO_PARTS.forEach(([part, sys, fn]) => {
    const oSys = sciShuffle(BIO_PARTS.map(x => x[1]).filter(x => x !== sys)).slice(0, 3);
    const oPart = sciShuffle(BIO_PARTS.map(x => x[0]).filter(x => x !== part)).slice(0, 3);
    arr.push({ title: `${part}: Function`, e: '🧬', lesson: `Inside a ${sys}, the ${part} performs this job: ${fn}.`, q: `What is the main job of the ${part}?`, c: [fn, 'Pumps lava underground', 'Turns plastic into stars', 'Generates radio signals'], g: '3–6' });
    arr.push({ title: `${part}: Location`, e: '🫀', lesson: `The ${part} is an essential structure of the ${sys}.`, q: `Where does the ${part} belong?`, c: [sys, ...oSys], g: '3–6' });
    arr.push({ title: `Identify: ${part}`, e: '🔬', lesson: `Hint: ${fn}.`, q: `Which structure matches: “${fn}”?`, c: [part, ...oPart], g: '3–6' });
  });
  return arr;
});

// ---------- 2. CHEMISTRY (200 lessons & quizzes) ----------
const CHEM_ELEMENTS = [
  ['Hydrogen', 'H', 1, 'Gas', 'Lightest element; fuels the Sun and stars'],
  ['Helium', 'He', 2, 'Gas', 'Makes balloons float; never burns'],
  ['Lithium', 'Li', 3, 'Metal', 'Used inside rechargeable phone batteries'],
  ['Carbon', 'C', 6, 'Nonmetal', 'Forms diamonds, pencils, and all living things'],
  ['Nitrogen', 'N', 7, 'Gas', 'Makes up about 78% of Earth’s air'],
  ['Oxygen', 'O', 8, 'Gas', 'Essential gas we breathe (~21% of air)'],
  ['Fluorine', 'F', 9, 'Gas', 'Helps protect tooth enamel in toothpaste'],
  ['Neon', 'Ne', 10, 'Gas', 'Glows bright orange-red in sign tubes'],
  ['Sodium', 'Na', 11, 'Metal', 'Combines with chlorine to form table salt'],
  ['Magnesium', 'Mg', 12, 'Metal', 'Found in green chlorophyll inside plants'],
  ['Aluminum', 'Al', 13, 'Metal', 'Lightweight metal used for cans & airplanes'],
  ['Silicon', 'Si', 14, 'Metalloid', 'Builds sand, glass, and computer microchips'],
  ['Phosphorus', 'P', 15, 'Nonmetal', 'Important in DNA, bones, and match tips'],
  ['Sulfur', 'S', 16, 'Nonmetal', 'Yellow mineral near volcanoes'],
  ['Chlorine', 'Cl', 17, 'Gas', 'Keeps swimming pool water clean'],
  ['Argon', 'Ar', 18, 'Gas', 'Unreactive gas inside light bulbs'],
  ['Potassium', 'K', 19, 'Metal', 'Found in bananas; helps muscles work'],
  ['Calcium', 'Ca', 20, 'Metal', 'Builds strong bones, teeth, and seashells'],
  ['Iron', 'Fe', 26, 'Metal', 'Magnetic metal used in steel & red blood'],
  ['Copper', 'Cu', 29, 'Metal', 'Reddish metal ideal for electric wires'],
  ['Zinc', 'Zn', 30, 'Metal', 'Protects steel bridges from rusting'],
  ['Silver', 'Ag', 47, 'Metal', 'Best metal conductor of electricity'],
  ['Tin', 'Sn', 50, 'Metal', 'Blended with copper to make bronze'],
  ['Iodine', 'I', 53, 'Nonmetal', 'Turns purple when heated; vital for health'],
  ['Gold', 'Au', 79, 'Metal', 'Shiny yellow metal that never rusts'],
  ['Mercury', 'Hg', 80, 'Liquid Metal', 'Only metal liquid at room temperature'],
  ['Lead', 'Pb', 82, 'Metal', 'Very dense soft gray metal'],
  ['Uranium', 'U', 92, 'Metal', 'Heavy element powering nuclear reactors'],
];

const CHEM_COMPOUNDS = [
  ['Water', 'H₂O', 'Liquid needed by all life on Earth'],
  ['Carbon Dioxide', 'CO₂', 'Gas exhaled by humans and absorbed by plants'],
  ['Table Salt', 'NaCl', 'Ionic crystal flavoring food'],
  ['Methane', 'CH₄', 'Simple gas molecule made of carbon and hydrogen'],
  ['Ozone', 'O₃', 'Upper-sky shield blocking harmful UV rays'],
  ['Ammonia', 'NH₃', 'Cleaning compound containing nitrogen & hydrogen'],
  ['Rust (Iron Oxide)', 'Fe₂O₃', 'Reddish coating formed when iron meets oxygen & water'],
  ['Glucose', 'C₆H₁₂O₆', 'Simple sugar made by plants for energy'],
];

const CHEM_CHANGES = [
  ['Melting ice cube', 'Physical', 'Only state changes; still H₂O'],
  ['Burning wood campfire', 'Chemical', 'New ash, smoke, and heat form'],
  ['Rusting bicycle chain', 'Chemical', 'Iron reacts with oxygen to make rust'],
  ['Cutting paper in half', 'Physical', 'Still paper, just smaller pieces'],
  ['Baking a cake', 'Chemical', 'Heat creates new fluffy edible substances'],
  ['Dissolving sugar in tea', 'Physical', 'Sugar molecules spread out unchanged'],
  ['Boiling water into steam', 'Physical', 'Liquid becomes gas; still water'],
  ['Vinegar + baking soda fizz', 'Chemical', 'Releases CO₂ gas bubbles'],
  ['Crushing a can', 'Physical', 'Shape changes; still aluminum'],
  ['Browning an apple slice', 'Chemical', 'Reacts with oxygen in the air'],
  ['Freezing orange juice', 'Physical', 'Turns liquid into solid ice pop'],
  ['Lighting a sparkler', 'Chemical', 'Light, heat, and new gases form'],
];

const CHEM_ITEMS = buildItems('chem', '⚗️', 200, [
  { title: 'What Is an Atom?', g: '3–6', lesson: 'Atoms are tiny building blocks of matter with protons, neutrons, and orbiting electrons.', q: 'Which tiny particles make up all matter?', c: ['Atoms', 'Pebbles', 'Droplets', 'Seeds'], fact: 'A million atoms side by side fit across the width of a human hair!' },
  { title: 'Three States of Matter', g: '1–2', lesson: 'Solids keep shape, liquids take container shape, and gases spread out to fill all space.', q: 'Which state of matter has NO fixed shape and fills its whole room?', c: ['Gas', 'Solid', 'Liquid', 'Crystal'], fact: 'Air around you is a mixture of invisible gases!' },
  { title: 'Acids vs. Bases', g: '3–6', lesson: 'The pH scale runs 0–14: below 7 is acidic (lemon), 7 is neutral (water), above 7 is basic (soap).', q: 'What is the pH of pure neutral water?', c: ['7', '1', '14', '100'], fact: 'Lemon juice tastes sour because it is acidic (around pH 2)!' },
  { title: 'Solutions & Solvents', g: '3–6', lesson: 'When salt (solute) dissolves in water (solvent), they form a uniform solution.', q: 'In saltwater, what is the solvent?', c: ['Water', 'Salt', 'Sand', 'Air'], fact: 'Ocean water is a giant natural solution!' },
  { title: 'Conservation of Mass', g: '3–6', lesson: 'Matter is never magically destroyed in a reaction — atoms simply rearrange into new combinations.', q: 'When baking soda and vinegar react in a sealed bag, total mass…', c: ['Stays the same', 'Drops to zero', 'Triples', 'Disappears'], fact: 'Every atom is accounted for before and after!' },
  { title: 'Periodic Table', g: '3–6', lesson: 'Elements are organized by atomic number (number of protons) into metals, nonmetals, and noble gases.', q: 'What tells you an element’s atomic number?', c: ['Number of protons', 'Its color', 'Its smell', 'Its melting day'], fact: 'Dmitri Mendeleev created the first modern periodic table in 1869!' },
  { title: 'Evaporation', g: '1–2', lesson: 'Heating a liquid gives molecules enough energy to escape into the air as gas.', q: 'Puddles disappearing on a sunny day is caused by…', c: ['Evaporation', 'Condensation', 'Rusting', 'Freezing'], fact: 'Warmer air speeds up evaporation!' },
  { title: 'Mixtures vs. Compounds', g: '3–6', lesson: 'A trail mix can be separated by hand (mixture); water (H₂O) is chemically bonded (compound).', q: 'Which is a mixture you can easily sort by hand?', c: ['Trail mix', 'Pure water', 'Salt crystal', 'Carbon dioxide'], fact: 'Magnets can even pull iron filings out of sand!' },
  { title: 'Thermal Conductors', g: '3–6', lesson: 'Metals transfer heat quickly (cooking pots), while wood and silicone insulate handles.', q: 'Why do cooking pans often have wooden or silicone handles?', c: ['They insulate against heat', 'They melt faster', 'They conduct electricity', 'They make bubbles'], fact: 'Good insulators protect your hands from burns!' },
  { title: 'Crystals', g: '3–6', lesson: 'Crystals form when atoms stack in repeating geometric patterns like snowflakes, salt, and quartz.', q: 'Which everyday food forms tiny cubic crystals?', c: ['Table salt', 'Milk', 'Juice', 'Steam'], fact: 'Sugar crystals are how rock candy is made!' },
  { title: 'Density: Sink or Float', g: '3–6', lesson: 'Objects denser than water sink; objects less dense float (like cork and wood).', q: 'Why does oil float on top of water?', c: ['Oil is less dense than water', 'Oil is magnetic', 'Oil freezes faster', 'Water pulls it up'], fact: 'Ice also floats because frozen water expands slightly!' },
  { title: 'Boiling Point of Water', g: '3–6', lesson: 'Pure water boils at 100°C (212°F) and freezes at 0°C (32°F).', q: 'At what Celsius temperature does pure water boil?', c: ['100°C', '0°C', '50°C', '25°C'], fact: 'Liquid water turns vigorously into steam at 100°C!' },
], () => {
  const arr = [];
  const syms = CHEM_ELEMENTS.map(e => e[1]);
  const names = CHEM_ELEMENTS.map(e => e[0]);
  const cats = ['Gas', 'Metal', 'Nonmetal', 'Metalloid', 'Liquid Metal'];

  CHEM_ELEMENTS.forEach(([name, sym, num, type, use]) => {
    arr.push({ title: `Symbol for ${name}`, e: '⚗️', lesson: `${name} has chemical symbol "${sym}" and atomic number ${num}. ${use}.`, q: `What is the periodic table symbol for ${name}?`, c: [sym, ...sciShuffle(syms.filter(x => x !== sym)).slice(0, 3)], g: '3–6' });
    arr.push({ title: `Element "${sym}"`, e: '🧪', lesson: `Symbol "${sym}" stands for ${name} (atomic #${num}).`, q: `Which element has the symbol "${sym}"?`, c: [name, ...sciShuffle(names.filter(x => x !== name)).slice(0, 3)], g: '3–6' });
    arr.push({ title: `Atomic Number: ${name}`, e: '🔢', lesson: `${name} (${sym}) has ${num} protons, so its atomic number is ${num}.`, q: `How many protons are in an atom of ${name}?`, c: [String(num), String(num + 1), String(Math.max(2, num - 1)), String(num + 4)], g: '3–6' });
    arr.push({ title: `${name}: Type`, e: '🧲', lesson: `${name} is a ${type.toLowerCase()}. ${use}.`, q: `At room temperature, ${name} is classified as a…`, c: [type, ...sciShuffle(cats.filter(x => x !== type)).slice(0, 3)], g: '3–6' });
    arr.push({ title: `${name}: Real Use`, e: '💡', lesson: `${name} (${sym}): ${use}.`, q: `Which element matches: “${use}”?`, c: [name, ...sciShuffle(names.filter(x => x !== name)).slice(0, 3)], g: '3–6' });
  });
  CHEM_COMPOUNDS.forEach(([name, f, desc]) => {
    const oF = sciShuffle(CHEM_COMPOUNDS.map(x => x[1]).filter(x => x !== f)).slice(0, 3);
    const oN = sciShuffle(CHEM_COMPOUNDS.map(x => x[0]).filter(x => x !== name)).slice(0, 3);
    arr.push({ title: `Formula: ${name}`, e: '💧', lesson: `${name} has chemical formula ${f}. ${desc}.`, q: `What is the chemical formula for ${name}?`, c: [f, ...oF], g: '3–6' });
    arr.push({ title: `Identify ${f}`, e: '🔬', lesson: `${f} is ${name}: ${desc}.`, q: `Which substance is written as ${f}?`, c: [name, ...oN], g: '3–6' });
  });
  CHEM_CHANGES.forEach(([ev, kind, why]) => {
    arr.push({ title: `${ev}`, e: '🔥', lesson: `${ev} is a ${kind.toLowerCase()} change because: ${why}.`, q: `Is “${ev}” a Physical or Chemical change?`, c: [kind, kind === 'Physical' ? 'Chemical' : 'Physical', 'Nuclear', 'Magnetic'], g: '3–6' });
  });
  // Scale/temperature conversion items (+ safety buffer so Chemistry always hits exact 200!)
  [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 12, 18, 22, 37, 42, 68, 72, 88].forEach(c => {
    const f = Math.round(c * 9 / 5 + 32);
    arr.push({ title: `Temp Check: ${c}°C`, e: '🌡️', lesson: `Convert Celsius to Fahrenheit: F = (C × 9/5) + 32. At ${c}°C, that equals ${f}°F!`, q: `What is ${c}°C in Fahrenheit?`, c: [`${f}°F`, `${f + 10}°F`, `${f - 8}°F`, `${c + 32}°F`], g: '3–6' });
  });
  return arr;
});

// ---------- 3. PHYSICS (200 lessons & quizzes) ----------
const PHYS_ITEMS = buildItems('phys', '⚡', 200, [
  { title: 'Gravity', g: '1–2', lesson: 'Gravity is an invisible pull between objects with mass — Earth pulls everything toward its center.', q: 'Which force pulls dropped balls back down to the ground?', c: ['Gravity', 'Friction', 'Magnetism', 'Sound'], fact: 'The Moon has 1/6th of Earth’s gravity so astronauts bounce high!' },
  { title: 'Friction', g: '3–6', lesson: 'Friction resists sliding when two surfaces rub together — producing warmth and grip.', q: 'Why do sneakers have rubber tread patterns on the bottom?', c: ['To increase friction and grip', 'To remove gravity', 'To make light', 'To store air'], fact: 'Ice has very little friction, which is why skates glide so smoothly!' },
  { title: 'Newton’s 1st Law (Inertia)', g: '3–6', lesson: 'An object at rest stays at rest and moving objects keep moving unless a force acts on them.', q: 'Why do cars have seatbelts during sudden stops?', c: ['Because of inertia (your body keeps moving forward)', 'To increase magnetism', 'To cool tires', 'To make sound'], fact: 'Seats stop the car, seatbelts safely stop you!' },
  { title: 'Speed Formula', g: '3–6', lesson: 'Speed = Distance ÷ Time. Faster speed covers more distance in the same time.', q: 'A bike travels 20 meters in 4 seconds. What is its speed?', c: ['5 m/s', '16 m/s', '24 m/s', '80 m/s'], fact: '20 ÷ 4 = 5 meters every second!' },
  { title: 'Reflection vs. Refraction', g: '3–6', lesson: 'Reflection bounces light off shiny mirrors; refraction bends light entering water or glass.', q: 'A mirror lets you see yourself because of…', c: ['Reflection', 'Refraction', 'Friction', 'Conduction'], fact: 'Lenses in eyeglasses use refraction to focus light clearly.' },
  { title: 'Sound Waves', g: '3–6', lesson: 'Sound travels as vibrations through air, water, or solids — never through empty outer space!', q: 'Why is outer space completely silent?', c: ['No air to carry sound vibrations', 'Too bright', 'Too cold', 'Stars absorb sound'], fact: 'Light travels far faster than sound (~300,000 km/s vs 343 m/s)!' },
  { title: 'Closed Circuits', g: '3–6', lesson: 'Electricity needs a complete unbroken loop (circuit) from a battery through a bulb and back.', q: 'What happens when a switch opens a circuit?', c: ['Electricity stops flowing', 'The bulb explodes', 'Gravity turns off', 'Magnets melt'], fact: 'Copper wires carry current inside safe plastic insulation.' },
  { title: 'Magnets', g: '1–2', lesson: 'Every magnet has North and South poles. Opposite poles attract; matching poles repel.', q: 'A North pole placed near a South pole will…', c: ['Attract (pull together)', 'Repel (push away)', 'Melt', 'Glow'], fact: 'Earth itself acts like a giant magnet for compasses!' },
  { title: 'Potential vs. Kinetic Energy', g: '3–6', lesson: 'Potential energy is stored energy (top of hill); kinetic energy is motion energy.', q: 'A rolling bowling ball has mainly…', c: ['Kinetic energy', 'Potential energy', 'Solar energy', 'Chemical energy'], fact: 'At the top of a roller coaster, energy is potential; diving down turns it kinetic!' },
  { title: 'Six Simple Machines', g: '3–6', lesson: 'Lever, pulley, wheel & axle, inclined plane (ramp), wedge, and screw make work easier.', q: 'Which simple machine is a seesaw?', c: ['Lever', 'Pulley', 'Screw', 'Wedge'], fact: 'Simple machines trade distance for reduced effort force!' },
], () => {
  const arr = [];
  // 1. Speed calculations (50 items)
  for (let t = 2; t <= 11; t++) {
    for (let s = 3; s <= 7; s++) {
      const d = s * t;
      arr.push({ title: `Speed: ${d}m in ${t}s`, e: '🏃', lesson: `Speed = Distance ÷ Time. Here: ${d} ÷ ${t} = ${s} m/s.`, q: `An object travels ${d} m in ${t} s. What is its speed?`, c: [`${s} m/s`, `${s + 2} m/s`, `${Math.max(1, s - 1)} m/s`, `${d + t} m/s`], g: '3–6' });
    }
  }
  // 2. Force = Mass × Acceleration (50 items)
  for (let m = 2; m <= 11; m++) {
    for (let a = 2; a <= 6; a++) {
      const f = m * a;
      arr.push({ title: `Force: ${m}kg × ${a}m/s²`, e: '💪', lesson: `Newton’s 2nd Law: Force (N) = Mass × Acceleration. ${m} × ${a} = ${f} N.`, q: `What force pushes a ${m} kg cart accelerating at ${a} m/s²?`, c: [`${f} N`, `${f + m} N`, `${Math.max(1, f - a)} N`, `${m + a} N`], g: '3–6' });
    }
  }
  // 3. Distance = Speed × Time (45 items)
  for (let s = 4; s <= 12; s++) {
    for (let t = 2; t <= 6; t++) {
      const d = s * t;
      arr.push({ title: `Distance: ${s}m/s × ${t}s`, e: '🚀', lesson: `Distance = Speed × Time. Moving at ${s} m/s for ${t} seconds covers ${d} m.`, q: `How far do you travel at ${s} m/s for ${t} seconds?`, c: [`${d} m`, `${d + s} m`, `${Math.max(2, d - t)} m`, `${s + t} m`], g: '3–6' });
    }
  }
  // 4. Power / Voltage / Work = Force × Distance (45 items)
  for (let f = 5; f <= 13; f++) {
    for (let d = 2; d <= 6; d++) {
      const w = f * d;
      arr.push({ title: `Work: ${f}N × ${d}m`, e: '⚙️', lesson: `Work (Joules) = Force × Distance. ${f} N × ${d} m = ${w} J.`, q: `Pushing with ${f} N over ${d} m does how much work?`, c: [`${w} J`, `${w + 5} J`, `${Math.max(1, w - 3)} J`, `${f + d} J`], g: '3–6' });
    }
  }
  return arr;
});

// ---------- 4. ASTRONOMY (200 lessons & quizzes) ----------
const ASTRO_BODIES = [
  ['Mercury', '1st', 'Rocky', '88 days', 'Smallest planet and closest to the Sun'],
  ['Venus', '2nd', 'Rocky', '225 days', 'Hottest planet due to thick greenhouse clouds'],
  ['Earth', '3rd', 'Rocky', '365 days', 'Only known planet with liquid surface water & life'],
  ['Mars', '4th', 'Rocky', '687 days', 'Red Planet home to giant volcano Olympus Mons'],
  ['Jupiter', '5th', 'Gas Giant', '12 years', 'Largest planet with the Great Red Spot storm'],
  ['Saturn', '6th', 'Gas Giant', '29 years', 'Famous for bright wide rings of ice and rock'],
  ['Uranus', '7th', 'Ice Giant', '84 years', 'Pale blue planet tilted sideways as it orbits'],
  ['Neptune', '8th', 'Ice Giant', '165 years', 'Windiest outer planet in deep blue'],
  ['Pluto', 'Kuiper Belt', 'Dwarf Planet', '248 years', 'Icy dwarf planet with a heart-shaped plain'],
  ['Ceres', 'Asteroid Belt', 'Dwarf Planet', '4.6 years', 'Largest body inside the main asteroid belt'],
  ['Moon', 'Orbits Earth', 'Natural Satellite', '27 days', 'Causes Earth’s ocean tides and reflects sunlight'],
  ['Europa', 'Orbits Jupiter', 'Moon', '3.5 days', 'Icy moon hiding a salty underground ocean'],
  ['Titan', 'Orbits Saturn', 'Moon', '16 days', 'Only moon with a thick atmosphere and liquid lakes'],
  ['Sun', 'Center', 'Star', '—', 'Giant glowing plasma star holding 99.8% of our system’s mass'],
];

const ASTRO_ITEMS = buildItems('astro', '🔭', 200, [
  { title: 'Our Galaxy: Milky Way', g: '3–6', lesson: 'Our solar system lives inside a giant spiral galaxy called the Milky Way containing 100+ billion stars.', q: 'What galaxy contains Earth and our Sun?', c: ['Milky Way', 'Andromeda', 'Orion', 'Whirlpool'], fact: 'Andromeda is our nearest major spiral galaxy neighbor!' },
  { title: 'Light-Year', g: '3–6', lesson: 'A light-year is the DISTANCE light travels in one whole year (~9.5 trillion km).', q: 'What does a light-year measure?', c: ['Distance', 'Time', 'Weight', 'Temperature'], fact: 'Sunlight takes about 8 minutes to travel from the Sun to Earth!' },
  { title: 'Seasons on Earth', g: '3–6', lesson: 'Earth is tilted at 23.5°. As it orbits the Sun, different hemispheres lean toward or away from sunlight.', q: 'What causes Earth’s four seasons?', c: ['Earth’s tilted axis as it orbits', 'Earth getting closer in summer', 'The Moon blocking light', 'Ocean waves'], fact: 'When it is summer in the north, it is winter in the south!' },
  { title: 'Solar Eclipse', g: '3–6', lesson: 'During a solar eclipse, the Moon passes directly between the Sun and Earth, casting a shadow.', q: 'Which body stands in the middle during a solar eclipse?', c: ['The Moon', 'Mars', 'Jupiter', 'Venus'], fact: 'During a lunar eclipse, Earth sits between the Sun and Moon!' },
  { title: 'Black Holes', g: '3–6', lesson: 'A black hole forms from a massive dying star whose gravity is so strong not even light escapes.', q: 'Why does a black hole appear black?', c: ['Gravity traps even light', 'It is made of coal', 'It freezes instantly', 'Clouds cover it'], fact: 'A giant supermassive black hole sits at the Milky Way’s center.' },
  { title: 'Comets vs. Asteroids', g: '3–6', lesson: 'Asteroids are rocky chunks; comets are dusty ice balls that grow glowing tails near the Sun.', q: 'What forms when a comet’s ice heats up near the Sun?', c: ['A glowing tail', 'Ringed mountains', 'Liquid oceans', 'Rainbows'], fact: 'Halley’s Comet returns every 76 years!' },
  { title: 'Constellations', g: '1–2', lesson: 'Constellations are star patterns in the night sky that ancient travelers used for navigation.', q: 'Which famous star pattern helps point toward the North Star?', c: ['The Big Dipper', 'Saturn’s Rings', 'Olympus Mons', 'Europa'], fact: 'The International Astronomical Union recognizes 88 official constellations!' },
  { title: 'First Moon Landing', g: '3–6', lesson: 'Apollo 11 landed humans on the Moon on July 20, 1969 — Neil Armstrong took the first step.', q: 'Which mission landed the first humans on the Moon?', c: ['Apollo 11', 'Voyager 1', 'Sputnik', 'Perseverance'], fact: 'Footprints stay on the Moon because there is no wind to erase them!' },
  { title: 'James Webb Space Telescope', g: '3–6', lesson: 'Space telescopes orbit above Earth’s blurry atmosphere to take sharp infrared views of early galaxies.', q: 'Why are telescopes like Hubble and James Webb sent to space?', c: ['To avoid blurry clouds & atmosphere', 'To touch planets', 'To make rain', 'To burn faster'], fact: 'They can observe galaxies formed over 13 billion years ago!' },
], () => {
  const arr = [];
  const types = ['Rocky', 'Gas Giant', 'Ice Giant', 'Dwarf Planet', 'Natural Satellite', 'Moon', 'Star'];
  const orders = ASTRO_BODIES.map(b => b[1]);
  const years = ASTRO_BODIES.map(b => b[3]);
  const names = ASTRO_BODIES.map(b => b[0]);

  ASTRO_BODIES.forEach(([name, ord, typ, orb, fact]) => {
    arr.push({ title: `${name}: Type`, e: '🪐', lesson: `${name} is classified as a ${typ}. ${fact}.`, q: `What type of space object is ${name}?`, c: [typ, ...sciShuffle(types.filter(x => x !== typ)).slice(0, 3)], g: '3–6' });
    arr.push({ title: `${name}: Position`, e: '🌌', lesson: `${name} position: ${ord}.`, q: `Where is ${name} located?`, c: [ord, ...sciShuffle(orders.filter(x => x !== ord)).slice(0, 3)], g: '1–2' });
    arr.push({ title: `${name}: Fact`, e: '✨', lesson: `${name}: ${fact}.`, q: `Which space object matches: “${fact}”?`, c: [name, ...sciShuffle(names.filter(x => x !== name)).slice(0, 3)], g: '3–6' });
    if (orb !== '—') arr.push({ title: `${name}: Orbit Time`, e: '⏱️', lesson: `${name} completes one orbit in about ${orb}.`, q: `About how long does ${name} take to complete one orbit?`, c: [orb, ...sciShuffle(years.filter(x => x !== orb && x !== '—')).slice(0, 3)], g: '3–6' });
  });
  // Light travel distance & Earth days/rotation facts across numbers (140+ distinct exercises)
  for (let yrs = 1; yrs <= 25; yrs++) {
    arr.push({ title: `Earth Orbits: ${yrs} Yr`, e: '🌍', lesson: `Earth orbits the Sun once every 365 days. In ${yrs} normal year${yrs === 1 ? '' : 's'}, that is ${yrs * 365} days!`, q: `How many days are in ${yrs} non-leap Earth year${yrs === 1 ? '' : 's'}?`, c: [`${yrs * 365}`, `${yrs * 365 + 10}`, `${yrs * 300}`, `${yrs * 400}`], g: '3–6' });
  }
  for (let hrs = 2; hrs <= 26; hrs++) {
    arr.push({ title: `Earth Spin: ${hrs} Days`, e: '🌗', lesson: `One Earth rotation (day + night) takes 24 hours. ${hrs} rotations = ${hrs * 24} hours.`, q: `How many hours are in ${hrs} full Earth rotations?`, c: [`${hrs * 24}`, `${hrs * 12}`, `${hrs * 24 + 12}`, `${hrs * 30}`], g: '3–6' });
  }
  for (let ly = 2; ly <= 45; ly++) {
    const mins = ly * 8;
    arr.push({ title: `Light Time Scale ×${ly}`, e: '☀️', lesson: `Sunlight takes 8 minutes to travel 1 Astronomical Unit (Earth–Sun). At ${ly}× that distance, light takes ${mins} minutes!`, q: `If light takes 8 min for 1 AU, how long for ${ly} AU?`, c: [`${mins} min`, `${mins + 8} min`, `${Math.max(4, mins - 6)} min`, `${ly + 8} min`], g: '3–6' });
  }
  for (let au = 1; au <= 50; au++) {
    const mk = au * 150;
    arr.push({ title: `AU to km: ${au} AU`, e: '🚀', lesson: `1 Astronomical Unit (AU) ≈ 150 million km. ${au} AU ≈ ${mk} million km.`, q: `About how many million km is ${au} AU?`, c: [`${mk}`, `${mk + 50}`, `${Math.max(10, mk - 50)}`, `${au * 100}`], g: '3–6' });
  }
  return arr;
});

// ---------- 5. EARTH SCIENCE (200 lessons & quizzes) ----------
const EARTH_TOPICS = [
  ['Granite', 'Igneous', 'Hard speckled rock formed from slowly cooled magma'],
  ['Basalt', 'Igneous', 'Dark rock making up much of the ocean floor'],
  ['Obsidian', 'Igneous', 'Glossy volcanic glass cooled rapidly from lava'],
  ['Pumice', 'Igneous', 'Light volcanic rock with air holes that floats in water'],
  ['Sandstone', 'Sedimentary', 'Layered rock pressed from ancient sand grains'],
  ['Limestone', 'Sedimentary', 'Formed from ancient seashells and coral skeletons'],
  ['Shale', 'Sedimentary', 'Fine mudstone often preserving leaf and fish fossils'],
  ['Marble', 'Metamorphic', 'Changed from limestone by heat and pressure; used in statues'],
  ['Slate', 'Metamorphic', 'Flat dark rock squeezed from shale; used on roofs'],
  ['Quartzite', 'Metamorphic', 'Super-hard rock formed from heated sandstone'],
  ['Troposphere', 'Atmosphere', 'Lowest air layer where weather and clouds happen'],
  ['Stratosphere', 'Atmosphere', 'Layer holding the protective ozone shield'],
  ['Mesosphere', 'Atmosphere', 'Middle layer where most meteors burn up'],
  ['Thermosphere', 'Atmosphere', 'Hot upper layer where auroras and space station orbit'],
  ['Exosphere', 'Atmosphere', 'Outermost air layer fading into space'],
  ['Cumulus', 'Cloud', 'Puffy white cotton-ball clouds of fair weather'],
  ['Stratus', 'Cloud', 'Flat gray blanket clouds bringing drizzle or fog'],
  ['Cirrus', 'Cloud', 'High wispy ice-crystal clouds signaling change'],
  ['Cumulonimbus', 'Cloud', 'Tall storm clouds creating thunder and lightning'],
];

const EARTH_ITEMS = buildItems('earth', '🌍', 200, [
  { title: 'Layers of Earth', g: '3–6', lesson: 'From outside to center: thin solid Crust → thick hot Mantle → liquid Outer Core → solid iron Inner Core.', q: 'Which thin solid layer of Earth do we live on?', c: ['Crust', 'Mantle', 'Inner Core', 'Outer Core'], fact: 'Earth’s core is nearly as hot as the surface of the Sun!' },
  { title: 'The Water Cycle', g: '1–2', lesson: 'Evaporation rises, condensation builds clouds, precipitation falls as rain/snow, and collection returns water to oceans.', q: 'What step of the water cycle forms clouds?', c: ['Condensation', 'Evaporation', 'Erosion', 'Melting'], fact: 'Earth recycles the exact same water dinosaurs drank!' },
  { title: 'Weathering vs. Erosion', g: '3–6', lesson: 'Weathering breaks rock into smaller pieces; erosion moves those pieces away using wind, water, or ice.', q: 'A river carrying sand downstream to the ocean is…', c: ['Erosion', 'Condensation', 'Orbiting', 'Photosynthesis'], fact: 'Rivers carved the massive Grand Canyon over millions of years!' },
  { title: 'Plate Tectonics', g: '3–6', lesson: 'Earth’s crust floats on giant slow-moving puzzle pieces called tectonic plates, causing quakes and mountains.', q: 'What forms when two continental plates slowly collide?', c: ['Mountain ranges', 'Hurricanes', 'Rainbows', 'Oceans evaporate'], fact: 'The Himalayas are still growing taller every year!' },
  { title: 'Renewable Energy', g: '3–6', lesson: 'Renewable resources (sun, wind, water) replenish naturally; fossil fuels (coal, oil) take millions of years.', q: 'Which energy source is renewable?', c: ['Wind', 'Coal', 'Natural gas', 'Crude oil'], fact: 'Solar panels and wind turbines generate clean electricity!' },
  { title: 'Ring of Fire', g: '3–6', lesson: 'Most of Earth’s active volcanoes and earthquakes circle the Pacific Ocean plate boundaries.', q: 'Which ocean is surrounded by the Ring of Fire?', c: ['Pacific Ocean', 'Arctic Ocean', 'Indian Ocean', 'Red Sea'], fact: 'Over 75% of the world’s volcanoes lie there!' },
], () => {
  const arr = [];
  const cats = ['Igneous', 'Sedimentary', 'Metamorphic', 'Atmosphere', 'Cloud'];
  const names = EARTH_TOPICS.map(x => x[0]);

  EARTH_TOPICS.forEach(([name, cat, desc]) => {
    arr.push({ title: `${name}: Category`, e: '🪨', lesson: `${name} is a ${cat.toLowerCase()} type. ${desc}.`, q: `How is ${name} classified in Earth Science?`, c: [cat, ...sciShuffle(cats.filter(x => x !== cat)).slice(0, 3)], g: '3–6' });
    arr.push({ title: `Identify: ${name}`, e: '🌍', lesson: `${desc}.`, q: `Which matches: “${desc}”?`, c: [name, ...sciShuffle(names.filter(x => x !== name)).slice(0, 3)], g: '3–6' });
  });
  // Mineral Mohs hardness scale facts (10 minerals) + ocean/elevation/earthquake magnitude exercises
  const mohs = [['Talc',1],['Gypsum',2],['Calcite',3],['Fluorite',4],['Apatite',5],['Feldspar',6],['Quartz',7],['Topaz',8],['Corundum',9],['Diamond',10]];
  mohs.forEach(([m, h]) => {
    arr.push({ title: `Mohs Hardness: ${m}`, e: '💎', lesson: `On the Mohs scale (1=softest, 10=hardest), ${m} has hardness ${h}.`, q: `What is the Mohs hardness score of ${m}?`, c: [String(h), String(Math.min(10, h + 1) === h ? h - 2 : Math.min(10, h + 1)), String(Math.max(1, h - 1) === h ? h + 2 : Math.max(1, h - 1)), String(Math.max(1, (h + 4) % 10 || 5))], g: '3–6' });
    arr.push({ title: `Hardness #${h}`, e: '🪨', lesson: `Hardness #${h} on the Mohs scale is ${m}.`, q: `Which mineral has Mohs hardness ${h}?`, c: [m, ...sciShuffle(mohs.map(x => x[0]).filter(x => x !== m)).slice(0, 3)], g: '3–6' });
  });
  // Geologic cooling / depth / rainfall / erosion math-science drills
  for (let km = 1; km <= 45; km++) {
    const temp = 20 + km * 25;
    arr.push({ title: `Crust Depth: ${km} km`, e: '🌋', lesson: `Earth gets warmer deeper underground (~25°C per km near the crust). At ${km} km deep: 20 + ${km}×25 = ${temp}°C!`, q: `Starting at 20°C and gaining 25°C per km, what is temp at ${km} km deep?`, c: [`${temp}°C`, `${temp + 25}°C`, `${temp - 20}°C`, `${km * 20}°C`], g: '3–6' });
  }
  for (let yrs = 10; yrs <= 100; yrs += 2) {
    const mm = yrs * 3;
    arr.push({ title: `Erosion Over ${yrs} Yrs`, e: '🌊', lesson: `If a cliff erodes 3 mm per year, in ${yrs} years it loses ${mm} mm!`, q: `At 3 mm per year, how much rock erodes in ${yrs} years?`, c: [`${mm} mm`, `${mm + 30} mm`, `${mm - 15} mm`, `${yrs + 3} mm`], g: '3–6' });
  }
  for (let d = 5; d <= 50; d++) {
    const cm = d * 2;
    arr.push({ title: `Plate Drift: ${d} Yrs`, e: '🗺️', lesson: `Tectonic plates drift roughly 2 cm per year. Over ${d} years they move ${cm} cm!`, q: `At 2 cm per year, how far does a tectonic plate drift in ${d} years?`, c: [`${cm} cm`, `${cm + 10} cm`, `${Math.max(1, cm - 4)} cm`, `${d + 2} cm`], g: '3–6' });
  }
  return arr;
});

// ---------- 6. ROBOTICS (200 lessons & quizzes) ----------
const ROBO_PARTS = [
  ['Ultrasonic Sensor', 'Sensor', 'Measures distance to walls using bounced sound waves'],
  ['Light Sensor', 'Sensor', 'Detects brightness and follows dark tape lines'],
  ['Touch Bumper', 'Sensor', 'Triggers when a robot bumps into an obstacle'],
  ['Temperature Sensor', 'Sensor', 'Measures heat or cold in the surrounding air'],
  ['Camera Sensor', 'Sensor', 'Captures images so AI can spot faces or objects'],
  ['Microphone', 'Sensor', 'Listens for voice commands and claps'],
  ['Gyroscope', 'Sensor', 'Detects balance, tilt, and turning direction'],
  ['GPS Receiver', 'Sensor', 'Finds exact outdoor position using satellites'],
  ['DC Motor', 'Actuator', 'Spins wheels continuously so a robot drives'],
  ['Servo Motor', 'Actuator', 'Moves to a precise angle like a robot elbow'],
  ['Gripper Claw', 'Actuator', 'Opens and closes to pick up and release objects'],
  ['LED Light', 'Output', 'Flashes colors to signal robot status'],
  ['Speaker / Buzzer', 'Output', 'Plays alerts, beeps, and speech responses'],
  ['Microcontroller', 'Controller', 'Mini computer brain running the robot’s code'],
  ['Battery Pack', 'Power', 'Stores electrical energy to keep circuits running'],
  ['Gear Train', 'Mechanical', 'Changes motor speed and turning power (torque)'],
];

const ROBO_ITEMS = buildItems('robo', '🤖', 200, [
  { title: 'Sense → Think → Act', g: '1–2', lesson: 'Every robot follows three steps: SENSE the world, THINK with code/brain, and ACT with motors/outputs.', q: 'Which order do robots follow to interact with the world?', c: ['Sense → Think → Act', 'Act → Sleep → Sense', 'Break → Think → Stop', 'Think → Hide → Run'], fact: 'Even a robot vacuum uses bumpers and code to map your floor!' },
  { title: 'What Is an Algorithm?', g: '1–2', lesson: 'An algorithm is a clear step-by-step recipe of instructions a computer or robot can follow.', q: 'A step-by-step list of instructions for a robot is an…', c: ['Algorithm', 'Battery', 'Wheel', 'Magnet'], fact: 'Making a peanut-butter sandwich is a real-life algorithm!' },
  { title: 'Debugging', g: '3–6', lesson: 'A bug is a mistake in code; debugging means finding and fixing it carefully.', q: 'Finding and fixing a mistake inside robot code is called…', c: ['Debugging', 'Charging', 'Soldering', 'Spinning'], fact: 'The term became famous in 1947 after a real moth stuck in a computer!' },
  { title: 'Loops in Coding', g: '3–6', lesson: 'A loop repeats the same commands without rewriting them over and over.', q: 'Which coding block repeats “drive forward, turn 90°” four times to draw a square?', c: ['Loop (Repeat 4)', 'Sensor', 'Speaker', 'Bug'], fact: 'Loops keep programs short, neat, and easy to edit!' },
  { title: 'Conditionals (IF / ELSE)', g: '3–6', lesson: 'Conditionals let a robot choose: IF wall is close, turn right; ELSE keep driving forward.', q: 'Which statement lets a robot make a decision?', c: ['IF / ELSE', 'Power Off', 'Repeat 0', 'Delete'], fact: 'Self-driving cars make thousands of IF/ELSE decisions every second!' },
  { title: 'Binary Code (0s & 1s)', g: '3–6', lesson: 'Computers represent everything using only two digits: 0 (OFF) and 1 (ON).', q: 'Which two digits make up binary code?', c: ['0 and 1', '1 and 2', 'A and B', '5 and 9'], fact: 'Each 0 or 1 is called a bit; 8 bits make 1 byte!' },
  { title: 'Mars Rovers', g: '3–6', lesson: 'NASA rovers like Perseverance explore Mars with cameras, rock drills, nuclear power, and a tiny helicopter!', q: 'Why must Mars rovers drive themselves partially with AI?', c: ['Radio signals take minutes to travel from Earth', 'No sun exists on Mars', 'They have no cameras', 'They only fly'], fact: 'Signals take 4–22 minutes each way between Earth and Mars!' },
  { title: 'Autonomous vs. Remote', g: '3–6', lesson: 'Remote robots wait for human buttons; autonomous robots decide on their own using sensors + code.', q: 'A robot vacuum that maps a room by itself is…', c: ['Autonomous', 'Wooden', 'Manual', 'Magnetic'], fact: 'Autonomous drones also inspect farms and solar panels!' },
], () => {
  const arr = [];
  const pTypes = ['Sensor', 'Actuator', 'Output', 'Controller', 'Power', 'Mechanical'];
  const pNames = ROBO_PARTS.map(x => x[0]);

  ROBO_PARTS.forEach(([name, typ, desc]) => {
    arr.push({ title: `${name}: Type`, e: '🤖', lesson: `In robotics, a ${name} is a ${typ}. ${desc}.`, q: `What category of robot part is the ${name}?`, c: [typ, ...sciShuffle(pTypes.filter(x => x !== typ)).slice(0, 3)], g: '3–6' });
    arr.push({ title: `${name}: Job`, e: '⚙️', lesson: `${name} (${typ}): ${desc}.`, q: `Which robot part does this: “${desc}”?`, c: [name, ...sciShuffle(pNames.filter(x => x !== name)).slice(0, 3)], g: '3–6' });
  });
  // Binary conversion lessons (1..60 → real CS fundamentals!)
  for (let n = 1; n <= 60; n++) {
    const bin = n.toString(2);
    const d1 = (n + 1).toString(2), d2 = Math.max(0, n - 1).toString(2), d3 = (n + 3).toString(2);
    arr.push({ title: `Binary: ${n} → Base-2`, e: '💻', lesson: `Computers write ${n} in binary (base-2 place values 32, 16, 8, 4, 2, 1) as ${bin}.`, q: `How is the decimal number ${n} written in binary?`, c: [bin, d1, d2, d3], g: '3–6' });
    if (n <= 40) {
      arr.push({ title: `Decode Binary: ${bin}`, e: '🔢', lesson: `Add up every place value with a "1" bit: ${bin} = ${n}.`, q: `What decimal number equals the binary code ${bin}?`, c: [String(n), String(n + 1), String(Math.max(0, n - 1)), String(n + 2)], g: '3–6' });
    }
  }
  // Loop execution counting lessons (repeat × steps → guaranteed 200+ distinct items!)
  for (let rep = 2; rep <= 10; rep++) {
    for (let st = 2; st <= 9; st++) {
      const tot = rep * st;
      arr.push({ title: `Loop: ${rep} × ${st}`, e: '🔁', lesson: `A loop running ${rep} times with ${st} forward steps each moves the robot ${tot} total steps!`, q: `A robot repeats “move ${st} steps” ${rep} times. Total steps?`, c: [`${tot}`, `${tot + st}`, `${Math.max(1, tot - rep)}`, `${rep + st}`], g: '3–6' });
    }
  }
  return arr;
});

const SCIENCE_DISCIPLINES = [
  { id: 'biology', name: 'Biology', icon: '🧬', grade: '3–6', color: '#2fbf84', desc: 'Cells, plants, animals, habitats, genetics & food webs', items: BIO_ITEMS },
  { id: 'chemistry', name: 'Chemistry', icon: '⚗️', grade: '3–6', color: '#ff8c42', desc: 'Atoms, periodic elements, compounds, pH & reactions', items: CHEM_ITEMS },
  { id: 'physics', name: 'Physics', icon: '⚡', grade: '3–6', color: '#4d96ff', desc: 'Speed, force, gravity, friction, circuits, light & sound', items: PHYS_ITEMS },
  { id: 'astronomy', name: 'Astronomy', icon: '🔭', grade: '3–6', color: '#6c5ce7', desc: 'Planets, moons, stars, galaxies, eclipses & light-years', items: ASTRO_ITEMS },
  { id: 'earth', name: 'Earth Science', icon: '🌍', grade: '3–6', color: '#0ca678', desc: 'Layers of Earth, rocks, Mohs scale, water cycle & plates', items: EARTH_ITEMS },
  { id: 'robotics', name: 'Robotics', icon: '🤖', grade: '3–6', color: '#e64980', desc: 'Sensors, motors, algorithms, loops, binary & Mars rovers', items: ROBO_ITEMS },
];

// Add matching Concept Guides for all 6 Scientific Disciplines
if (typeof CONCEPT_GUIDES !== 'undefined' && CONCEPT_GUIDES.science) {
  [
    { id: 'biology', icon: '🧬', title: 'Biology (200 Lessons)', grade: '3–6', what: 'The study of all living things — from microscopic cells and DNA to animals, plants, and ecosystems.', why: 'Helps us understand medicine, healthy food, protecting wildlife, and how our own bodies stay alive.', example: 'Knowing how bees pollinate crops explains why protecting meadows keeps apples and berries on our table!' },
    { id: 'chemistry', icon: '⚗️', title: 'Chemistry (200 Lessons)', grade: '3–6', what: 'The study of atoms, elements, compounds, and how substances combine and change.', why: 'Chemistry powers cooking, clean drinking water, batteries, medicines, and recycling!', example: 'When baking soda and vinegar fizz into carbon dioxide bubbles, that is a real chemical reaction in your kitchen!' },
    { id: 'physics', icon: '⚡', title: 'Physics (200 Lessons)', grade: '3–6', what: 'The study of motion, speed, force, gravity, energy, light, sound, and electricity.', why: 'Explains how bikes balance, planes fly, bridges stay strong, and phones send signals.', example: 'Calculating speed (Distance ÷ Time) tells you how fast your scooter or a rocket is traveling!' },
    { id: 'astronomy', icon: '🔭', title: 'Astronomy (200 Lessons)', grade: '3–6', what: 'The study of planets, moons, stars, galaxies, eclipses, and the universe beyond Earth.', why: 'Guides satellites, GPS maps, time zones, and teaches us how rare and special Earth is.', example: 'Tracking Moon phases and eclipses helps scientists predict ocean tides and launch space missions!' },
    { id: 'earth', icon: '🌍', title: 'Earth Science (200 Lessons)', grade: '3–6', what: 'The study of rocks, minerals, volcanoes, earthquakes, weather, clouds, and the water cycle.', why: 'Helps keep communities safe from storms and earthquakes and teaches us how to protect clean water.', example: 'Knowing why clouds condense and rivers erode helps engineers design bridges and weather forecasts!' },
    { id: 'robotics', icon: '🤖', title: 'Robotics (200 Lessons)', grade: '3–6', what: 'Combining sensors, motors, electronics, and coding (binary, loops, IF/ELSE) to build smart machines.', why: 'Robots assist doctors, assemble cars, clean floors, and explore Mars where humans cannot easily go!', example: 'A Mars rover senses rocks, thinks with its algorithm, and steers its wheels carefully around craters!' },
  ].forEach(g => CONCEPT_GUIDES.science.push(g));
}
