// ===== History Module: Humanity, Nations, Culture, Diversity, Population & World Heritage =====

const HIST_MODULES = [
  { id: 'humanity', icon: '🏺', name: 'History of Humanity', desc: 'Timeline from early humans to the modern digital world', grade: '1–2' },
  { id: 'nations', icon: '🏛️', name: 'Nations & Civilizations', desc: 'How nations, trade networks, laws & cooperation formed', grade: '3–6' },
  { id: 'culture', icon: '🎭', name: 'Culture & Traditions', desc: 'Writing, music, art, festivals, food & inventions', grade: '1–2' },
  { id: 'diversity', icon: '🤝', name: 'Diversity & Perspectives', desc: 'Migration, 7,000+ languages, respect & global daily life', grade: '1–2' },
  { id: 'population', icon: '📊', name: 'Population & Cities', desc: 'Growth from 5M to 8B+, megacities & human progress', grade: '3–6' },
  { id: 'heritage', icon: '🗿', name: 'World Heritage', desc: '18 iconic monuments & natural wonders across continents', grade: '1–2' },
];

const HUMANITY_TIMELINE = [
  { era: '~300,000 BCE', title: 'Early Humans & Migration', icon: '👣', body: 'Early Homo sapiens appeared in Africa and gradually migrated across Asia, Europe, Australia, and the Americas — adapting to ice ages, forests, and coastlines.' },
  { era: '~10,000 BCE', title: 'The Agricultural Revolution', icon: '🌾', body: 'People began farming wheat, rice, maize, and yams and taming animals. Steady food supplies allowed permanent villages, pottery, and growing populations.' },
  { era: '~3,200 BCE', title: 'Writing & First Cities', icon: '📜', body: 'Sumer (Mesopotamia) created cuneiform writing and Egypt created hieroglyphs. Writing let societies record trade, stories, laws, astronomy, and history.' },
  { era: '~3000–500 BCE', title: 'River Valley Civilizations', icon: '🏛️', body: 'Great civilizations rose along rivers: Egypt (Nile), Mesopotamia (Tigris & Euphrates), Indus Valley (Indus), and Ancient China (Yellow River) — building canals, calendars, and cities.' },
  { era: '~800 BCE–500 CE', title: 'Classical Greece, Rome & Aksum', icon: '⚖️', body: 'Greece explored democracy, theater, and philosophy; Rome built roads, aqueducts, and law; the Kingdom of Aksum (Ethiopia/Eritrea) connected Africa, Arabia, and India in trade.' },
  { era: '~200 BCE–1450 CE', title: 'The Silk Road & Global Trade', icon: '🐫', body: 'Overland and sea routes linked China, India, Persia, Africa, and Europe — carrying silk, spices, paper, compasses, ideas, music, and medical knowledge.' },
  { era: '~750–1250 CE', title: 'The Islamic Golden Age', icon: '🔭', body: 'Scholars in Baghdad, Cairo, Córdoba, and Samarkand preserved ancient knowledge and pioneered algebra (al-jabr), optics, hospitals, star charts, and universities.' },
  { era: '~800–1600 CE', title: 'West African Empires (Ghana, Mali, Songhai)', icon: '📚', body: 'Empires of gold, salt, and scholarship thrived along the Niger River. Timbuktu became a renowned center of libraries, mathematics, astronomy, and law.' },
  { era: '~300–1530 CE', title: 'Maya, Aztec & Inca Civilizations', icon: '🌽', body: 'In the Americas, the Maya mastered calendars and astronomy, the Aztecs engineered floating gardens in Tenochtitlán, and the Inca built stone roads high in the Andes.' },
  { era: '~1400–1700 CE', title: 'Renaissance & Printing Press', icon: '🖨️', body: 'Art, science, and curiosity flourished in Europe and worldwide. Gutenberg’s printing press made books affordable, spreading literacy and discovery rapidly.' },
  { era: '~1760–1914 CE', title: 'The Industrial Revolution', icon: '🚂', body: 'Steam engines, railways, electricity, and factories reshaped cities, travel, and communication — lifting manufacturing while also raising new debates about labor and the environment.' },
  { era: '1945–Today', title: 'Independence, Space & Digital Age', icon: '💻', body: 'Nations across Africa and Asia won independence, the United Nations formed to promote peace, vaccines and antibiotics doubled life expectancy, humans walked on the Moon, and the internet connected billions.' },
];

const NATIONS_LESSONS = [
  { title: 'How Nations & Borders Form', icon: '🗺️', body: 'Nations grow from shared history, language, geography, treaties, and laws. Over time, small villages joined into city-states, kingdoms, empires, and today’s ~195 sovereign countries.' },
  { title: 'Constitutions, Rights & Laws', icon: '⚖️', body: 'Most modern countries use a written constitution to explain how leaders are chosen, how courts stay fair, and how citizens’ rights (like education and free speech) are protected.' },
  { title: 'Trade & Interdependence', icon: '🚢', body: 'No country produces everything alone. Nations trade food, medicine, energy, textiles, and technology — meaning cooperation helps communities around the world prosper.' },
  { title: 'Independence Movements', icon: '🕊️', body: 'Across the 18th–20th centuries, peoples in the Americas, Asia, and Africa fought peacefully and courageously for self-rule, voting rights, and equal dignity under law.' },
  { title: 'The United Nations & Global Teamwork', icon: '🌐', body: 'Founded in 1945 with 193 member states today, the UN coordinates peacekeeping, clean-water programs, vaccination drives, disaster relief, and climate agreements.' },
];

const CULTURE_LESSONS = [
  { title: 'World Writing Systems', icon: '✍️', body: 'Humanity invented many scripts: Latin alphabet, Arabic, Devanagari (Hindi), Chinese characters, Cyrillic, Hangul (Korea), Ge’ez (Ethiopia), and Japanese Kana/Kanji.' },
  { title: 'Music & Storytelling', icon: '🎶', body: 'Every culture tells its history through sound — West African griots and kora harps, Andean panpipes, Indian sitar, Celtic fiddles, Japanese taiko drums, jazz, and hip-hop.' },
  { title: 'Festivals Around the World', icon: '🏮', body: 'Celebrations bring families together: Lunar New Year, Diwali, Eid, Christmas, Hanukkah, Kwanzaa, Holi, Carnival, Día de los Muertos, and Harvest Festivals worldwide.' },
  { title: 'World Cuisine & Crops', icon: '🍲', body: 'Global plates share crops traded across history: maize, potatoes, and tomatoes came from the Americas; rice and tea from Asia; coffee from Ethiopia; wheat and olives from the Mediterranean.' },
  { title: 'Inventions That Changed Life', icon: '💡', body: 'Paper & compass (China), zero & decimal numerals (India), algebra & optics (Islamic Golden Age), metallurgy & architecture (Africa), astronomy & farming (Americas), electricity & computers (modern global teams).' },
];

const DIVERSITY_LESSONS = [
  { title: 'One Human Family, Many Journeys', icon: '🌍', body: 'Genetic science shows all humans share more than 99.9% of the same DNA! Our varied languages, traditions, and foods reflect how creatively communities adapted to every corner of Earth.' },
  { title: 'Over 7,000 Living Languages', icon: '🗣️', body: 'People speak more than 7,000 languages worldwide — from widely spoken ones like English, Mandarin, Hindi, Spanish, French, Arabic, and Swahili to cherished Indigenous tongues.' },
  { title: 'Migration & Cultural Exchange', icon: '✈️', body: 'Throughout history, families moved for work, safety, study, or curiosity — blending music, recipes, art, and inventions into vibrant multicultural cities like London, Toronto, Lagos, and New York.' },
  { title: 'Respect, Empathy & Curiosity', icon: '💛', body: 'Learning how classmates celebrate, eat, speak, and solve problems builds empathy. Differences are not barriers — they are superpowers that help teams invent better solutions!' },
  { title: 'Daily Life Across Continents', icon: '🏫', body: 'Children everywhere play games, learn math, help family, and dream big — whether riding a school bus in Ohio, walking past tea fields in Kenya, taking a bullet train in Japan, or greeting friends in Brazil.' },
];

const POPULATION_MILESTONES = [
  { year: '10,000 BCE', count: '5 Million', val: 0.005, note: 'Hunter-gatherer era begins transitioning to farming villages.' },
  { year: '1 CE', count: '300 Million', val: 0.3, note: 'Roman, Han China, Indian, and African trade networks flourish.' },
  { year: '1800', count: '1 Billion', val: 1.0, note: 'Industrial Revolution starts; better roads and food transport.' },
  { year: '1960', count: '3 Billion', val: 3.0, note: 'Clean water, vaccines, and antibiotics dramatically cut childhood illness.' },
  { year: '2000', count: '6 Billion', val: 6.0, note: 'Rapid global growth in cities, literacy, and digital communication.' },
  { year: '2026', count: '~8.2 Billion', val: 8.2, note: 'More than half of humanity now lives in cities; global literacy exceeds 87%.' },
];

const MEGACITIES = [
  'Tokyo (Japan) — ~37M metro', 'Delhi (India) — ~34M metro', 'Shanghai (China) — ~30M metro',
  'São Paulo (Brazil) — ~23M metro', 'Cairo (Egypt) — ~22M metro', 'Mexico City (Mexico) — ~22M metro',
  'Mumbai (India) — ~21M metro', 'New York (USA) — ~19M metro', 'Lagos (Nigeria) — ~17M+ rapidly growing',
];

const WORLD_HERITAGE = [
  { name: 'Great Pyramids of Giza', where: 'Egypt (Africa)', era: '~2560 BCE', icon: '🔺', why: 'Ancient royal tombs engineered from millions of limestone blocks with astonishing precision.' },
  { name: 'Great Wall of China', where: 'China (Asia)', era: '7th c. BCE–1600s', icon: '🧱', why: 'Over 21,000 km of walls and watchtowers built across mountains to protect northern trade routes.' },
  { name: 'Machu Picchu', where: 'Peru (South America)', era: '~1450 CE', icon: '🏔️', why: 'High-Andean Inca citadel showcasing terraced farming and mortar-free earthquake-resistant stonework.' },
  { name: 'Taj Mahal', where: 'India (Asia)', era: '1632–1653 CE', icon: '🕌', why: 'White marble masterpiece combining Persian, Indian, and Islamic symmetry and inlaid gemstones.' },
  { name: 'Great Zimbabwe', where: 'Zimbabwe (Africa)', era: '11th–15th c. CE', icon: '🏰', why: 'Towering dry-stone walled city that was the center of a thriving southern African gold-trade kingdom.' },
  { name: 'Acropolis & Parthenon', where: 'Greece (Europe)', era: '5th c. BCE', icon: '🏛️', why: 'Hilltop marble temples symbolizing classical Greek democracy, art, philosophy, and engineering.' },
  { name: 'Colosseum', where: 'Italy (Europe)', era: '80 CE', icon: '🏟️', why: 'Iconic Roman amphitheater holding 50,000 spectators with clever arches and crowd-flow tunnels.' },
  { name: 'Petra', where: 'Jordan (Asia)', era: '4th c. BCE', icon: '🏜️', why: 'Rose-red Nabataean trading city carved directly into desert sandstone cliffs with hidden water channels.' },
  { name: 'Angkor Wat', where: 'Cambodia (Asia)', era: '12th c. CE', icon: '🛕', why: 'World’s largest religious monument complex, famous for carved sandstone galleries and moats.' },
  { name: 'Lalibela Rock Churches', where: 'Ethiopia (Africa)', era: '12th–13th c. CE', icon: '⛪', why: 'Eleven medieval churches sculpted straight down out of solid volcanic rock.' },
  { name: 'Timbuktu Manuscripts', where: 'Mali (Africa)', era: '13th–16th c. CE', icon: '📜', why: 'Hundreds of thousands of historic books on astronomy, medicine, math, poetry, and law.' },
  { name: 'Chichén Itzá', where: 'Mexico (North America)', era: '600–1200 CE', icon: '🐍', why: 'Maya pyramid city designed as a giant solar calendar casting shadow serpents at equinoxes.' },
  { name: 'Stonehenge', where: 'United Kingdom (Europe)', era: '~3000 BCE', icon: '🪨', why: 'Prehistoric stone ring aligned precisely with summer solstice sunrise and winter solstice sunset.' },
  { name: 'Alhambra Palace', where: 'Spain (Europe)', era: '13th–14th c. CE', icon: '🎨', why: 'Stunning palace celebrating geometric tilework, courtyards, fountains, and botanical gardens.' },
  { name: 'Statue of Liberty', where: 'United States (North America)', era: '1886 CE', icon: '🗽', why: 'Gift from France symbolizing friendship, freedom, and welcome to immigrants arriving by sea.' },
  { name: 'Mesa Verde', where: 'United States (North America)', era: '600–1300 CE', icon: '🧱', why: 'Ancestral Puebloan cliff dwellings built safely beneath canyon sandstone overhangs.' },
  { name: 'Sydney Opera House', where: 'Australia (Oceania)', era: '1973 CE', icon: '⛵', why: '20th-century architectural icon shaped like billowing harbor sails celebrating performing arts.' },
  { name: 'Serengeti National Park', where: 'Tanzania (Africa)', era: 'Natural Heritage', icon: '🦁', why: 'Protects Earth’s largest overland wildlife migration — millions of wildebeest, zebras, and gazelles.' },
];

let histState = { mod: 'humanity', query: '' };

function _histPool() {
  return [
    { tag: '🏺 Humanity', lvl: 1, q: 'Which major change ~10,000 BCE let humans build permanent villages?', answer: 'Farming (Agriculture)', choices: ['Spaceflight','Farming (Agriculture)','Electricity','Printing press'], explain: 'Growing crops and taming animals gave steady food supplies so towns could grow.' },
    { tag: '🏺 Humanity', lvl: 1, q: 'On which continent did early humans first appear?', answer: 'Africa', choices: ['Europe','Asia','Africa','South America'], explain: 'Fossil and genetic evidence shows early Homo sapiens originated in Africa.' },
    { tag: '🏺 Humanity', lvl: 2, q: 'Which famous West African city became renowned for its libraries and scholars?', answer: 'Timbuktu', choices: ['Timbuktu','Rome','Athens','Sydney'], explain: 'Timbuktu in Mali preserved hundreds of thousands of manuscripts on math, astronomy, law, and medicine.' },
    { tag: '🏺 Humanity', lvl: 2, q: 'Which trade network linked China, India, Persia, Africa, and Europe for centuries?', answer: 'The Silk Road', choices: ['Panama Canal','The Silk Road','Appalachian Trail','Pacific Ring'], explain: 'Silk Road caravans and ships carried silk, spices, paper, compasses, and ideas.' },
    { tag: '🏺 Humanity', lvl: 3, q: 'Which medieval era pioneered algebra ("al-jabr"), optics, and early hospitals?', answer: 'Islamic Golden Age', choices: ['Ice Age','Islamic Golden Age','Stone Age','Space Age'], explain: 'Scholars in Baghdad, Cairo, and Córdoba advanced algebra, astronomy, optics, and medicine.' },
    { tag: '🏛️ Nations', lvl: 2, q: 'What global organization founded in 1945 brings 193 countries together for peace?', answer: 'United Nations (UN)', choices: ['United Nations (UN)','NASA','Olympic Games','Silk Road'], explain: 'The UN coordinates peacekeeping, health, clean water, and climate cooperation worldwide.' },
    { tag: '🏛️ Nations', lvl: 2, q: 'What written document outlines a country’s laws, leader powers, and citizens’ rights?', answer: 'Constitution', choices: ['Dictionary','Constitution','Atlas','Passport'], explain: 'A constitution defines how government works and protects rights and fairness.' },
    { tag: '🎭 Culture', lvl: 1, q: 'Which ancient civilization invented paper and the magnetic compass?', answer: 'China', choices: ['China','Norway','Brazil','Australia'], explain: 'Chinese innovators invented papermaking, printing, compasses, and silk weaving.' },
    { tag: '🎭 Culture', lvl: 2, q: 'Which civilization introduced the concept of zero and base-10 decimal numerals?', answer: 'India', choices: ['India','Greece','Rome','Canada'], explain: 'Indian mathematicians formalized zero and positional decimal digits used worldwide today.' },
    { tag: '🎭 Culture', lvl: 1, q: 'From which country did the coffee plant originally spread to the world?', answer: 'Ethiopia', choices: ['Ethiopia','Sweden','Japan','Mexico'], explain: 'Coffee originated in the Ethiopian highlands before becoming a beloved global drink.' },
    { tag: '🤝 Diversity', lvl: 1, q: 'Roughly how much DNA do ALL human beings share in common?', answer: 'Over 99.9%', choices: ['About 50%','About 75%','Over 99.9%','Only 10%'], explain: 'All humans belong to one big human family sharing more than 99.9% of our DNA.' },
    { tag: '🤝 Diversity', lvl: 2, q: 'Roughly how many living languages are spoken across the world today?', answer: 'Over 7,000', choices: ['About 50','About 200','About 1,000','Over 7,000'], explain: 'Earth is extraordinarily diverse with more than 7,000 living languages!' },
    { tag: '📊 Population', lvl: 2, q: 'Roughly how many people live on Planet Earth today (2026)?', answer: 'About 8.2 billion', choices: ['500 million','2 billion','About 8.2 billion','50 billion'], explain: 'Earth’s population grew past 8 billion in late 2022 thanks to cleaner water, medicine, and food security.' },
    { tag: '📊 Population', lvl: 3, q: 'When did the global population first reach 1 billion people?', answer: 'Around 1800', choices: ['10,000 BCE','1 CE','Around 1800','2020'], explain: 'Humanity reached 1 billion around 1800, then grew rapidly with healthcare and sanitation.' },
    ...WORLD_HERITAGE.slice(0, 12).map(h => {
      const others = WORLD_HERITAGE.filter(x => x.name !== h.name).sort(() => Math.random()-0.5).slice(0, 3).map(x => x.where);
      return { tag: '🗿 Heritage', lvl: h.name.includes('Pyramids') || h.name.includes('Wall') || h.name.includes('Liberty') ? 1 : 2, q: `Where is ${h.name} located?`, answer: h.where, choices: [h.where, ...others].sort(() => Math.random()-0.5), explain: `${h.name} (${h.era}) is in ${h.where}. ${h.why}` };
    })
  ];
}

function makeHistQuestion(mod = 'mixed', lvl = null) {
  let pool = _histPool();
  const map = { humanity: 'Humanity', nations: 'Nations', culture: 'Culture', diversity: 'Diversity', population: 'Population', heritage: 'Heritage' };
  if (map[mod]) pool = pool.filter(q => q.tag.includes(map[mod]));
  if (lvl && pool.some(q => q.lvl <= lvl)) pool = pool.filter(q => q.lvl <= lvl);
  const pick = pool[Math.floor(Math.random() * pool.length)] || _histPool()[0];
  return {
    html: `<div class="q-tag">${esc(pick.tag)}</div><div class="q-text">${esc(pick.q)}</div>`,
    choices: pick.choices,
    answer: pick.answer,
    explain: pick.explain,
    speak: pick.q
  };
}

function historyTopics() {
  const curLvl = activeLevel || (kid() ? defaultLevel(kid().age) : 2);
  return `${topbar('🏺 World History & Heritage', 'home')}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    ${guideBanner('history', 'historyTopics')}
    ${gradeFilterBar(false)}
    ${levelSelectorBar()}
    <button class="guide-banner bank-banner" data-act="openBank" data-arg="history">
      <span>📚</span>
      <span><b>1,200 Lessons + 1,200 Quizzes per Level!</b> Open History Library (Easy / Medium / Difficult → 7,200 items) →</span>
    </button>
    <div class="card" style="text-align:center;margin-bottom:14px;background:linear-gradient(135deg,#fef3c7,#fae8ff)">
      <p style="margin:0 0 8px"><b>Discover our shared human story!</b> Journey through humanity’s timeline, nations, cultures, diversity, population growth, and 18 world heritage wonders.</p>
      <div class="row">
        <button class="btn primary" data-act="startHistQuiz" data-arg="mixed">🎯 Mixed History Quiz (${levelName(curLvl)})</button>
      </div>
    </div>
    <h2 class="sec-title">📜 Explore History Topics</h2>
    <div class="grid">${HIST_MODULES.filter(matchesGrade).map(m => `
      <button class="topic" data-act="openHist" data-arg="${m.id}">
        <span class="big">${m.icon}</span>${esc(m.name)}
        <small>${esc(m.desc)}</small>${gBadge(m)}
      </button>`).join('')}
    </div>`;
}

function histModuleView() {
  const mod = HIST_MODULES.find(m => m.id === histState.mod) || HIST_MODULES[0];
  let body = '';
  if (mod.id === 'humanity') {
    body = `<p class="caption" style="margin:0 0 10px">💡 Click any historical era to flip it open for full classroom context, lasting legacy, examples &amp; discussion prompts!</p>
      <div class="fcard-grid">${HUMANITY_TIMELINE.map((t, idx) => renderFlipCard({
        id: `fc-hum-${idx}`, icon: t.icon, badge: t.era, title: t.title, accent: '#b45309',
        hook: t.body.slice(0, 92) + '…',
        explanation: t.body,
        whyItMatters: `The innovations, migration paths, and social changes of "${t.title}" (${t.era}) laid essential foundations for modern writing, law, medicine, farming, science, and global communication.`,
        examples: [
          `Timeframe: ${t.era} — Era #${idx + 1} of 12 in humanity's timeline.`,
          `Before vs. After: compare how families stored food, traveled, or shared knowledge before and after "${t.title}".`,
          `Modern echo: identify one tool, word, building style, or law today connected to this era.`
        ],
        discussionPrompt: `If you lived during "${t.title}" (${t.era}), what daily task would feel hardest compared to today — and what skill would you want to learn first?`
      })).join('')}</div>`;
  } else if (mod.id === 'nations') {
    body = `<div class="fcard-grid">${NATIONS_LESSONS.map((l, idx) => renderFlipCard({
      id: `fc-nat-${idx}`, icon: l.icon, badge: 'Civics & Nations', title: l.title, accent: '#4338ca',
      hook: l.body.slice(0, 92) + '…',
      explanation: l.body,
      whyItMatters: `Strong laws, fair institutions, diplomacy, and international trade allow millions of people with different views to live peacefully, solve shared problems, and prosper together.`,
      examples: [
        `Classroom parallel: compare how a school sets fair rules to how a country applies a constitution or treaty.`,
        `Global link: nearly every meal, smartphone, or medicine relies on cooperation between multiple nations.`,
        `Civic habit: voting, volunteering, and listening respectfully to differing opinions strengthen communities.`
      ],
      discussionPrompt: `What rule or agreement helps your classroom, family, or team work together fairly like a peaceful nation?`
    })).join('')}</div>`;
  } else if (mod.id === 'culture') {
    body = `<div class="fcard-grid">${CULTURE_LESSONS.map((l, idx) => renderFlipCard({
      id: `fc-cul-${idx}`, icon: l.icon, badge: 'World Culture', title: l.title, accent: '#be123c',
      hook: l.body.slice(0, 92) + '…',
      explanation: l.body,
      whyItMatters: `Studying world cultures builds respect, curiosity, and pride in one's own heritage — showing how music, food, writing, and inventions traveled across continents to enrich everyone.`,
      examples: [
        `Everyday example: look around your kitchen or bookshelf to trace items from 3 different continents.`,
        `Cross-cultural story: ideas like zero, paper, coffee, and musical scales spread because people shared knowledge.`,
        `Family activity: ask an elder about a favorite family celebration, song, recipe, or proverb.`
      ],
      discussionPrompt: `Which tradition, dish, or invention from another culture do you enjoy in your everyday life?`
    })).join('')}</div>`;
  } else if (mod.id === 'diversity') {
    body = `<div class="fcard-grid">${DIVERSITY_LESSONS.map((l, idx) => renderFlipCard({
      id: `fc-div-${idx}`, icon: l.icon, badge: 'Global Perspectives', title: l.title, accent: '#0f766e',
      hook: l.body.slice(0, 92) + '…',
      explanation: l.body,
      whyItMatters: `Diversity expands creativity, problem-solving, and empathy. When classrooms welcome multiple languages, traditions, and viewpoints, every learner feels valued and prepares for an interconnected world.`,
      examples: [
        `Science fact: genetic studies confirm ALL humans share over 99.9% of the same DNA.`,
        `Language richness: over 7,000 living languages carry unique stories, humor, and wisdom about nature.`,
        `Teamwork power: groups with diverse backgrounds often spot blind spots faster and invent better ideas.`
      ],
      discussionPrompt: `How can you show curiosity and respect when meeting someone whose language, food, or traditions differ from yours?`
    })).join('')}</div>`;
  } else if (mod.id === 'population') {
    const bars = POPULATION_MILESTONES.map(m => {
      const pct = Math.max(2, Math.round((m.val / 8.2) * 100));
      return `<div style="margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;font-size:.9rem"><b>${esc(m.year)}</b><span><b>${esc(m.count)}</b></span></div>
        <div style="background:#e2e8f0;border-radius:999px;height:14px;overflow:hidden;margin:3px 0"><div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#f59e0b,#db2777);border-radius:999px"></div></div>
        <div class="caption">${esc(m.note)}</div>
      </div>`;
    }).join('');
    body = `<div class="card" style="margin-bottom:14px"><h3 style="margin-top:0">📈 World Population Growth Timeline</h3>${bars}</div>
      <div class="fcard-grid" style="margin-bottom:14px">${POPULATION_MILESTONES.map((m, idx) => renderFlipCard({
        id: `fc-pop-${idx}`, icon: '📊', badge: m.year, title: `Population: ${m.count}`, accent: '#db2777',
        hook: m.note,
        explanation: `Around ${m.year}, Earth's estimated human population reached ${m.count}. ${m.note}`,
        whyItMatters: `Tracking population growth helps cities and nations plan clean water systems, hospitals, schools, housing, transportation, and sustainable energy.`,
        examples: [
          `Growth comparison: from 5 million in 10,000 BCE to ~8.2 billion in 2026 (over 1,600× larger!).`,
          `Health breakthrough: clean drinking water, vaccines, and nutrition drove the sharpest rise after 1900.`,
          `Urban shift: over half of all humans now live in cities rather than rural farms.`
        ],
        discussionPrompt: `What new challenges and opportunities appear when a city grows rapidly from 1 million to 20 million residents?`
      })).join('')}</div>
      <div class="card"><h3 style="margin-top:0">🌆 Major Megacities Around the Globe</h3><div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:6px">${MEGACITIES.map(m => `<span class="disc-num">${esc(m)}</span>`).join('')}</div></div>`;
  } else if (mod.id === 'heritage') {
    const q = (histState.query || '').trim().toLowerCase();
    const list = q ? WORLD_HERITAGE.filter(h => (h.name + ' ' + h.where + ' ' + h.why).toLowerCase().includes(q)) : WORLD_HERITAGE;
    body = `<div class="card" style="margin-bottom:12px"><input id="hist-search" class="type-inp" style="max-width:100%" placeholder="Search heritage sites, countries, or continents..." value="${esc(histState.query)}" /><p class="caption" style="margin:6px 0 0">Click any heritage monument to flip open full historical details, engineering insight &amp; preservation questions!</p></div>
      <div class="fcard-grid">${list.map((h, idx) => renderFlipCard({
        id: `fc-her-${idx}`, icon: h.icon, badge: h.era, title: h.name, accent: '#9333ea',
        hook: `${h.where} · ${h.why.slice(0, 80)}…`,
        explanation: `${h.name}, located in ${h.where} (${h.era}), is one of humanity's most treasured heritage landmarks. ${h.why}`,
        whyItMatters: `Preserving cultural and natural heritage protects irreplaceable craftsmanship, scientific ingenuity, stories of past generations, and ecosystems that belong to all humanity.`,
        tableHtml: `<table class="fc-table"><tbody><tr><th>Location</th><td>${esc(h.where)}</td></tr><tr><th>Period / Type</th><td>${esc(h.era)}</td></tr><tr><th>Significance</th><td>${esc(h.why)}</td></tr></tbody></table>`,
        examples: [
          `Map activity: locate ${h.where} on a globe or atlas and note the nearby river, ocean, or mountains.`,
          `Engineering / nature question: what materials or natural forces helped create ${h.name}?`,
          `Stewardship action: how do visitors help protect fragile heritage sites from wear and pollution?`
        ],
        discussionPrompt: `Why should future generations 500 years from now still be able to visit or study ${h.name}?`
      })).join('')}</div>`;
  }

  return `${topbar(`${mod.icon} ${mod.name}`, 'historyTopics')}
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
      <span class="caption">${esc(mod.desc)}</span>
      <button class="btn primary" data-act="startHistQuiz" data-arg="${mod.id}">🎯 Quiz This Topic</button>
    </div>
    ${body}`;
}

function bindHistSearch() {
  const inp = document.getElementById('hist-search');
  if (!inp) return;
  inp.oninput = () => {
    histState.query = inp.value;
    const val = inp.value;
    render();
    const next = document.getElementById('hist-search');
    if (next) { next.focus(); try { next.setSelectionRange(val.length, val.length); } catch { } }
  };
}
