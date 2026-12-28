// ===== Geography Module: Universe, Solar System, Planet Earth, Countries, Capitals & Economic Cities =====

const GEO_MODULES = [
  { id: 'universe', icon: '🌌', name: 'The Universe', desc: 'Big Bang, galaxies, stars, black holes & exoplanets', grade: '3–6' },
  { id: 'solar', icon: '🪐', name: 'Solar System', desc: 'Sun, all 8 planets, moons, comets, eclipses & seasons', grade: '1–2' },
  { id: 'earth', icon: '🌍', name: 'Planet Earth', desc: 'Layers, plates, continents, oceans, biomes & coordinates', grade: '1–2' },
  { id: 'countries', icon: '🗺️', name: 'Countries & Capitals', desc: '60+ countries across 5 regions with capital & economic cities', grade: '1–2' },
  { id: 'economic', icon: '🏙️', name: 'Economic Cities', desc: '20 global financial, trade & innovation hubs', grade: '3–6' },
];

const UNIVERSE_LESSONS = [
  { title: 'The Big Bang (~13.8 Billion Years Ago)', icon: '💥', grade: '3–6', body: 'The Universe began about 13.8 billion years ago from an ultra-hot, ultra-dense state and expanded rapidly. Over millions of years it cooled enough for atoms, stars, and galaxies to form.', fact: 'Space is still expanding today — distant galaxies are drifting farther apart!' },
  { title: 'Galaxies & the Milky Way', icon: '🌀', grade: '1–2', body: 'A galaxy is a huge island of billions of stars, gas, dust, and dark matter held together by gravity. Our home galaxy, the Milky Way, is a barred spiral galaxy containing 100–400 billion stars.', fact: 'Our Solar System orbits the center of the Milky Way roughly once every 230 million years.' },
  { title: 'How Stars Are Born & Live', icon: '⭐', grade: '1–2', body: 'Stars form inside giant glowing clouds of gas and dust called nebulae. Gravity squeezes the gas until nuclear fusion ignites, turning hydrogen into helium and radiating light and heat.', fact: 'A star’s color shows its temperature: blue stars are hottest, yellow (like our Sun) are medium, and red stars are coolest.' },
  { title: 'Nebulae — Cosmic Nurseries', icon: '☁️', grade: '3–6', body: 'Nebulae are vast clouds of gas and cosmic dust. Emission nebulae like the Orion Nebula glow brightly as newborn stars light them up from inside.', fact: 'The Orion Nebula is visible to the naked eye as the fuzzy middle "star" in Orion’s sword.' },
  { title: 'Black Holes & Gravity', icon: '🕳️', grade: '3–6', body: 'When the most massive stars collapse, gravity crushes them into black holes — regions where gravity is so strong that even light cannot escape past the event horizon.', fact: 'A supermassive black hole called Sagittarius A* sits at the center of the Milky Way.' },
  { title: 'Exoplanets (Worlds Beyond Our Sun)', icon: '🔭', grade: '3–6', body: 'An exoplanet is a planet that orbits a star other than our Sun. Astronomers have discovered over 5,500 exoplanets using space telescopes such as Kepler and James Webb.', fact: 'Some exoplanets orbit inside their star’s "habitable zone," where liquid water could exist.' },
  { title: 'Light-Years & Cosmic Distance', icon: '⚡', grade: '3–6', body: 'Space is so vast that kilometers are too small. One light-year is the distance light travels in one year — about 9.46 trillion kilometers (5.88 trillion miles).', fact: 'The nearest star system after our Sun, Alpha Centauri, is about 4.37 light-years away.' },
  { title: 'Dark Matter & Dark Energy', icon: '🌑', grade: '3–6', body: 'Normal matter (stars, planets, and us) makes up only about 5% of the Universe. Invisible dark matter (~27%) holds galaxies together, while dark energy (~68%) speeds up cosmic expansion.', fact: 'Scientists detect dark matter by watching how its gravity bends light and guides galaxies.' },
  { title: 'Constellations & Sky Navigation', icon: '✨', grade: '1–2', body: 'Constellations are recognizable star patterns like the Big Dipper, Orion, and Southern Cross. For thousands of years, travelers and sailors used them like maps in the night sky.', fact: 'Polaris (the North Star) sits nearly above Earth’s North Pole, helping point north.' },
  { title: 'Space Telescopes & Exploration', icon: '🛰️', grade: '1–2', body: 'Because Earth’s atmosphere blurs starlight, observatories like Hubble and the James Webb Space Telescope float in space to capture crisp views of ancient galaxies and newborn stars.', fact: 'The James Webb telescope observes infrared light to see through dusty star nurseries.' },
];

const SOLAR_SYSTEM_ITEMS = [
  { name: 'The Sun', type: 'Star (G-type)', icon: '☀️', order: 0, dist: '0 AU (center)', size: '1,392,700 km wide', moons: '8 planets orbit it', year: '—', color: '#f59e0b', fact: 'Contains 99.86% of all mass in the Solar System and powers weather, plants, and life on Earth.' },
  { name: 'Mercury', type: 'Rocky Planet', icon: '🪨', order: 1, dist: '58 million km (0.39 AU)', size: '4,879 km wide', moons: '0', year: '88 Earth days', color: '#94a3b8', fact: 'Smallest and fastest planet — swings from 430°C in sunlight to −180°C at night.' },
  { name: 'Venus', type: 'Rocky Planet', icon: '🌕', order: 2, dist: '108 million km (0.72 AU)', size: '12,104 km wide', moons: '0', year: '225 Earth days', color: '#eab308', fact: 'Hottest planet (~465°C) due to a thick CO₂ greenhouse atmosphere, and spins backward.' },
  { name: 'Earth', type: 'Rocky Planet', icon: '🌍', order: 3, dist: '150 million km (1 AU)', size: '12,742 km wide', moons: '1 (Moon)', year: '365.25 days', color: '#2563eb', fact: 'Only known world with liquid surface oceans, oxygen-rich air, and thriving life.' },
  { name: 'Mars', type: 'Rocky Planet', icon: '🔴', order: 4, dist: '228 million km (1.52 AU)', size: '6,779 km wide', moons: '2 (Phobos, Deimos)', year: '687 Earth days', color: '#dc2626', fact: 'The Red Planet — home to Olympus Mons, the tallest volcano in the Solar System (22 km high).' },
  { name: 'Jupiter', type: 'Gas Giant', icon: '🟠', order: 5, dist: '778 million km (5.2 AU)', size: '139,820 km wide', moons: '95 known', year: '11.9 Earth years', color: '#d97706', fact: 'Largest planet — so big that over 1,300 Earths could fit inside! Famous for the Great Red Spot.' },
  { name: 'Saturn', type: 'Gas Giant', icon: '🪐', order: 6, dist: '1.43 billion km (9.5 AU)', size: '116,460 km wide', moons: '146 known', year: '29.5 Earth years', color: '#ca8a04', fact: 'Known for dazzling icy rings stretching 282,000 km wide, yet only meters thick.' },
  { name: 'Uranus', type: 'Ice Giant', icon: '🩵', order: 7, dist: '2.87 billion km (19.2 AU)', size: '50,724 km wide', moons: '28 known', year: '84 Earth years', color: '#06b6d4', fact: 'Tilted 98° on its side — it rolls around the Sun like a giant pale-cyan barrel!' },
  { name: 'Neptune', type: 'Ice Giant', icon: '🔵', order: 8, dist: '4.5 billion km (30 AU)', size: '49,244 km wide', moons: '16 known', year: '164.8 Earth years', color: '#1d4ed8', fact: 'Windiest planet with supersonic storms blowing faster than 2,000 km/h.' },
  { name: 'Dwarf Planets', type: 'Pluto, Ceres, Eris', icon: '❄️', order: 9, dist: 'Asteroid & Kuiper Belts', size: '940–2,377 km', moons: 'Pluto has 5', year: '4.6–558 yrs', color: '#64748b', fact: 'Round worlds that orbit the Sun but have not cleared their orbital neighborhood.' },
  { name: 'Asteroid Belt & Comets', type: 'Small Bodies', icon: '☄️', order: 10, dist: 'Between Mars & Jupiter / Outer edge', size: 'Meters to hundreds of km', moons: '—', year: 'Varies', color: '#475569', fact: 'Asteroids are rocky leftovers; comets are icy visitors that sprout glowing tails near the Sun.' },
  { name: 'Eclipses, Seasons & Tides', type: 'Earth–Moon–Sun', icon: '🌗', order: 11, dist: 'Moon: 384,400 km from Earth', size: 'Tilt: 23.5°', moons: '—', year: 'Lunar cycle: 29.5 days', color: '#4f46e5', fact: 'Earth’s 23.5° axial tilt causes seasons; the Moon’s gravity drives ocean tides.' },
];

const EARTH_LESSONS = [
  { title: 'Earth’s Four Main Layers', icon: '🧅', grade: '1–2', body: 'Earth is built like an onion: the thin rocky Crust (where we live), the thick hot flowing Mantle, the liquid iron-nickel Outer Core (creates our magnetic field!), and the solid iron Inner Core.', fact: 'Earth’s Inner Core is about as hot as the surface of the Sun (~5,400°C).' },
  { title: 'Tectonic Plates, Earthquakes & Volcanoes', icon: '🌋', grade: '3–6', body: 'Earth’s crust is broken into giant jigsaw pieces called tectonic plates that slowly drift a few centimeters per year. Where plates collide or slide, mountains rise, volcanoes erupt, and earthquakes shake.', fact: 'The Pacific "Ring of Fire" contains about 75% of the world’s active volcanoes.' },
  { title: 'The 7 Continents', icon: '🗺️', grade: '1–2', body: 'Earth’s land is divided into 7 continents: Asia (largest & most populous), Africa, North America, South America, Antarctica (icy & uninhabited), Europe, and Australia / Oceania.', fact: 'Asia covers nearly 30% of Earth’s land area and is home to more than half of all people.' },
  { title: 'The 5 Oceans', icon: '🌊', grade: '1–2', body: 'Water covers 71% of Earth’s surface across 5 connected oceans: Pacific (largest & deepest), Atlantic, Indian, Southern (around Antarctica), and Arctic (smallest & coldest).', fact: 'The Mariana Trench in the Pacific Ocean plunges nearly 11 km (36,000 ft) deep!' },
  { title: 'The Atmosphere — Earth’s Shield', icon: '🛡️', grade: '3–6', body: 'Our blanket of air (~78% nitrogen, ~21% oxygen, ~1% other gases) has five layers: Troposphere (weather), Stratosphere (ozone layer), Mesosphere (burns meteors), Thermosphere (auroras), and Exosphere.', fact: 'The ozone layer blocks harmful ultraviolet rays from reaching living things.' },
  { title: 'The Water Cycle', icon: '🌧️', grade: '1–2', body: 'Sunlight evaporates ocean and lake water into vapor. Vapor rises, cools, and condenses into clouds. Gravity brings it back as precipitation (rain or snow), which collects in rivers and returns to the sea.', fact: 'The water you drink today has been recycling on Earth for billions of years.' },
  { title: 'Biomes & Climate Zones', icon: '🌿', grade: '1–2', body: 'Climate shapes major ecosystems (biomes): tropical rainforests, savannas, deserts, temperate forests, grasslands, taiga (boreal forest), and frozen polar tundra.', fact: 'Places near the Equator are generally warm year-round; places near the Poles are cold.' },
  { title: 'Latitude, Longitude & Time Zones', icon: '🧭', grade: '3–6', body: 'Invisible grid lines pinpoint every spot on Earth: Latitude runs east–west (0° Equator to 90° poles) and Longitude runs north–south (0° Prime Meridian in Greenwich). Earth rotates 15° per hour, creating 24 time zones.', fact: 'GPS uses satellites plus latitude/longitude to locate your phone within a few meters.' },
  { title: 'Equators, Tropics & Hemispheres', icon: '🌐', grade: '1–2', body: 'The Equator splits Earth into the Northern and Southern Hemispheres. The Prime Meridian splits it into Eastern and Western Hemispheres. When it is summer in the North, it is winter in the South!', fact: 'The Tropic of Cancer and Tropic of Capricorn frame the warm tropical belt.' },
  { title: 'Great Mountain Ranges', icon: '🏔️', grade: '1–2', body: 'Major ranges include the Himalayas (Asia — Mount Everest, 8,849 m), Andes (South America — longest range), Rockies (North America), Alps (Europe), and Atlas & Kilimanjaro (Africa).', fact: 'Mount Everest grows slightly taller each year as tectonic plates push upward.' },
  { title: 'Major Rivers & Freshwater Lakes', icon: '🏞️', grade: '1–2', body: 'Longest rivers include the Nile (Africa), Amazon (South America — largest flow), Yangtze (Asia), Mississippi-Missouri (North America), and Danube (Europe). Lake Baikal (Russia) is the deepest lake.', fact: 'Early cities almost always grew beside rivers for drinking water, farming, and trade.' },
  { title: 'Deserts & Great Rainforests', icon: '🏜️', grade: '1–2', body: 'The Sahara (Africa) is the largest hot desert, while Antarctica is the largest cold desert. The Amazon, Congo, and Southeast Asian rainforests store carbon and shelter over half of land species.', fact: 'Deserts are defined by low rainfall — less than 25 cm (10 inches) of precipitation per year.' },
];

const WORLD_COUNTRIES = [
  // Africa (14)
  { country: 'Nigeria', capital: 'Abuja', ecoCity: 'Lagos', region: 'Africa', landmark: 'Zuma Rock' },
  { country: 'Egypt', capital: 'Cairo', ecoCity: 'Cairo / Alexandria', region: 'Africa', landmark: 'Pyramids of Giza' },
  { country: 'South Africa', capital: 'Pretoria (exec) / Cape Town / Bloemfontein', ecoCity: 'Johannesburg', region: 'Africa', landmark: 'Table Mountain' },
  { country: 'Kenya', capital: 'Nairobi', ecoCity: 'Nairobi', region: 'Africa', landmark: 'Maasai Mara' },
  { country: 'Ethiopia', capital: 'Addis Ababa', ecoCity: 'Addis Ababa', region: 'Africa', landmark: 'Lalibela Churches' },
  { country: 'Morocco', capital: 'Rabat', ecoCity: 'Casablanca', region: 'Africa', landmark: 'Hassan II Mosque' },
  { country: 'Ghana', capital: 'Accra', ecoCity: 'Accra', region: 'Africa', landmark: 'Kakum Canopy Walk' },
  { country: 'DR Congo', capital: 'Kinshasa', ecoCity: 'Kinshasa / Lubumbashi', region: 'Africa', landmark: 'Congo River Basin' },
  { country: 'Tanzania', capital: 'Dodoma', ecoCity: 'Dar es Salaam', region: 'Africa', landmark: 'Mt. Kilimanjaro & Serengeti' },
  { country: 'Senegal', capital: 'Dakar', ecoCity: 'Dakar', region: 'Africa', landmark: 'Pink Lake (Lake Retba)' },
  { country: 'Rwanda', capital: 'Kigali', ecoCity: 'Kigali', region: 'Africa', landmark: 'Volcanoes National Park' },
  { country: 'Algeria', capital: 'Algiers', ecoCity: 'Algiers', region: 'Africa', landmark: 'Tassili n’Ajjer' },
  { country: 'Tunisia', capital: 'Tunis', ecoCity: 'Tunis', region: 'Africa', landmark: 'Carthage Ruins' },
  { country: 'Cameroon', capital: 'Yaoundé', ecoCity: 'Douala', region: 'Africa', landmark: 'Mount Cameroon' },
  // Americas (13)
  { country: 'United States', capital: 'Washington, D.C.', ecoCity: 'New York City', region: 'Americas', landmark: 'Grand Canyon & Statue of Liberty' },
  { country: 'Canada', capital: 'Ottawa', ecoCity: 'Toronto', region: 'Americas', landmark: 'Niagara Falls & Banff' },
  { country: 'Mexico', capital: 'Mexico City', ecoCity: 'Mexico City / Monterrey', region: 'Americas', landmark: 'Chichén Itzá' },
  { country: 'Brazil', capital: 'Brasília', ecoCity: 'São Paulo', region: 'Americas', landmark: 'Amazon Rainforest' },
  { country: 'Argentina', capital: 'Buenos Aires', ecoCity: 'Buenos Aires', region: 'Americas', landmark: 'Iguazú Falls' },
  { country: 'Colombia', capital: 'Bogotá', ecoCity: 'Bogotá / Medellín', region: 'Americas', landmark: 'Cartagena Old Town' },
  { country: 'Peru', capital: 'Lima', ecoCity: 'Lima', region: 'Americas', landmark: 'Machu Picchu' },
  { country: 'Chile', capital: 'Santiago', ecoCity: 'Santiago', region: 'Americas', landmark: 'Atacama Desert' },
  { country: 'Jamaica', capital: 'Kingston', ecoCity: 'Kingston', region: 'Americas', landmark: 'Blue Mountains' },
  { country: 'Cuba', capital: 'Havana', ecoCity: 'Havana', region: 'Americas', landmark: 'Old Havana' },
  { country: 'Costa Rica', capital: 'San José', ecoCity: 'San José', region: 'Americas', landmark: 'Arenal Volcano' },
  { country: 'Ecuador', capital: 'Quito', ecoCity: 'Guayaquil', region: 'Americas', landmark: 'Galápagos Islands' },
  { country: 'Panama', capital: 'Panama City', ecoCity: 'Panama City', region: 'Americas', landmark: 'Panama Canal' },
  // Asia (16)
  { country: 'China', capital: 'Beijing', ecoCity: 'Shanghai / Shenzhen', region: 'Asia', landmark: 'Great Wall of China' },
  { country: 'India', capital: 'New Delhi', ecoCity: 'Mumbai / Bengaluru', region: 'Asia', landmark: 'Taj Mahal' },
  { country: 'Japan', capital: 'Tokyo', ecoCity: 'Tokyo / Osaka', region: 'Asia', landmark: 'Mount Fuji' },
  { country: 'South Korea', capital: 'Seoul', ecoCity: 'Seoul / Busan', region: 'Asia', landmark: 'Gyeongbokgung Palace' },
  { country: 'Indonesia', capital: 'Jakarta (transitioning to Nusantara)', ecoCity: 'Jakarta', region: 'Asia', landmark: 'Borobudur' },
  { country: 'Thailand', capital: 'Bangkok', ecoCity: 'Bangkok', region: 'Asia', landmark: 'Grand Palace' },
  { country: 'Vietnam', capital: 'Hanoi', ecoCity: 'Ho Chi Minh City', region: 'Asia', landmark: 'Hạ Long Bay' },
  { country: 'Singapore', capital: 'Singapore', ecoCity: 'Singapore', region: 'Asia', landmark: 'Gardens by the Bay' },
  { country: 'Malaysia', capital: 'Kuala Lumpur', ecoCity: 'Kuala Lumpur', region: 'Asia', landmark: 'Petronas Towers' },
  { country: 'Philippines', capital: 'Manila', ecoCity: 'Makati / Metro Manila', region: 'Asia', landmark: 'Banaue Rice Terraces' },
  { country: 'UAE', capital: 'Abu Dhabi', ecoCity: 'Dubai', region: 'Asia', landmark: 'Burj Khalifa' },
  { country: 'Saudi Arabia', capital: 'Riyadh', ecoCity: 'Riyadh / Jeddah', region: 'Asia', landmark: 'Al-Ula' },
  { country: 'Turkey', capital: 'Ankara', ecoCity: 'Istanbul', region: 'Asia', landmark: 'Cappadocia & Hagia Sophia' },
  { country: 'Pakistan', capital: 'Islamabad', ecoCity: 'Karachi', region: 'Asia', landmark: 'K2 & Badshahi Mosque' },
  { country: 'Israel', capital: 'Jerusalem', ecoCity: 'Tel Aviv', region: 'Asia', landmark: 'Dead Sea' },
  { country: 'Jordan', capital: 'Amman', ecoCity: 'Amman', region: 'Asia', landmark: 'Petra' },
  // Europe (15)
  { country: 'United Kingdom', capital: 'London', ecoCity: 'London', region: 'Europe', landmark: 'Big Ben & Stonehenge' },
  { country: 'France', capital: 'Paris', ecoCity: 'Paris', region: 'Europe', landmark: 'Eiffel Tower & Louvre' },
  { country: 'Germany', capital: 'Berlin', ecoCity: 'Frankfurt / Munich', region: 'Europe', landmark: 'Brandenburg Gate' },
  { country: 'Italy', capital: 'Rome', ecoCity: 'Milan', region: 'Europe', landmark: 'Colosseum & Venice' },
  { country: 'Spain', capital: 'Madrid', ecoCity: 'Madrid / Barcelona', region: 'Europe', landmark: 'Sagrada Família' },
  { country: 'Portugal', capital: 'Lisbon', ecoCity: 'Lisbon / Porto', region: 'Europe', landmark: 'Belém Tower' },
  { country: 'Netherlands', capital: 'Amsterdam', ecoCity: 'Amsterdam / Rotterdam', region: 'Europe', landmark: 'Canal Ring & Windmills' },
  { country: 'Switzerland', capital: 'Bern', ecoCity: 'Zurich / Geneva', region: 'Europe', landmark: 'The Matterhorn' },
  { country: 'Belgium', capital: 'Brussels', ecoCity: 'Brussels / Antwerp', region: 'Europe', landmark: 'Grand Place' },
  { country: 'Sweden', capital: 'Stockholm', ecoCity: 'Stockholm', region: 'Europe', landmark: 'Vasa Museum' },
  { country: 'Norway', capital: 'Oslo', ecoCity: 'Oslo', region: 'Europe', landmark: 'Geirangerfjord' },
  { country: 'Greece', capital: 'Athens', ecoCity: 'Athens', region: 'Europe', landmark: 'Acropolis & Parthenon' },
  { country: 'Poland', capital: 'Warsaw', ecoCity: 'Warsaw', region: 'Europe', landmark: 'Kraków Old Town' },
  { country: 'Ireland', capital: 'Dublin', ecoCity: 'Dublin', region: 'Europe', landmark: 'Cliffs of Moher' },
  { country: 'Ukraine', capital: 'Kyiv', ecoCity: 'Kyiv', region: 'Europe', landmark: 'St. Sophia Cathedral' },
  // Oceania (4)
  { country: 'Australia', capital: 'Canberra', ecoCity: 'Sydney / Melbourne', region: 'Oceania', landmark: 'Sydney Opera House & Reef' },
  { country: 'New Zealand', capital: 'Wellington', ecoCity: 'Auckland', region: 'Oceania', landmark: 'Milford Sound' },
  { country: 'Fiji', capital: 'Suva', ecoCity: 'Suva / Nadi', region: 'Oceania', landmark: 'Coral Reef Lagoons' },
  { country: 'Papua New Guinea', capital: 'Port Moresby', ecoCity: 'Port Moresby', region: 'Oceania', landmark: 'Kokoda Track' },
];

const ECONOMIC_CITIES = [
  { city: 'New York City', country: 'United States', region: 'Americas', role: 'Wall Street, UN Headquarters, media & global finance' },
  { city: 'London', country: 'United Kingdom', region: 'Europe', role: 'Foreign exchange, insurance, banking & global law hub' },
  { city: 'Tokyo', country: 'Japan', region: 'Asia', role: 'World’s largest metro economy, robotics, electronics & auto' },
  { city: 'Singapore', country: 'Singapore', region: 'Asia', role: 'Top shipping port, banking & Southeast Asia tech gateway' },
  { city: 'Hong Kong', country: 'China (SAR)', region: 'Asia', role: 'International stock exchange, trade & wealth management' },
  { city: 'Shanghai', country: 'China', region: 'Asia', role: 'World’s busiest container port & China’s financial center' },
  { city: 'Frankfurt', country: 'Germany', region: 'Europe', role: 'European Central Bank & Eurozone financial hub' },
  { city: 'Zurich', country: 'Switzerland', region: 'Europe', role: 'Global banking, insurance & precision engineering' },
  { city: 'Dubai', country: 'UAE', region: 'Asia', role: 'Middle East aviation, tourism, logistics & finance crossroads' },
  { city: 'Paris', country: 'France', region: 'Europe', role: 'Luxury fashion, aerospace, tourism & European commerce' },
  { city: 'Toronto', country: 'Canada', region: 'Americas', role: 'Canada’s banking capital, AI research & film hub' },
  { city: 'Sydney', country: 'Australia', region: 'Oceania', role: 'Australia’s financial capital & Pacific trade gateway' },
  { city: 'Mumbai', country: 'India', region: 'Asia', role: 'India’s stock exchange, Bollywood & maritime trade hub' },
  { city: 'São Paulo', country: 'Brazil', region: 'Americas', role: 'South America’s largest economy, industry & finance hub' },
  { city: 'Lagos', country: 'Nigeria', region: 'Africa', role: 'West Africa’s tech startup ("Yabacon Valley"), port & music hub' },
  { city: 'Johannesburg', country: 'South Africa', region: 'Africa', role: 'Southern Africa’s banking, mining & corporate capital' },
  { city: 'Seoul', country: 'South Korea', region: 'Asia', role: 'Semiconductors, consumer tech, innovation & K-culture' },
  { city: 'Amsterdam', country: 'Netherlands', region: 'Europe', role: 'Historic trading hub, green tech & European logistics' },
  { city: 'San Francisco Bay', country: 'United States', region: 'Americas', role: 'Silicon Valley — software, AI & venture capital center' },
  { city: 'Nairobi', country: 'Kenya', region: 'Africa', role: 'East Africa’s mobile-banking ("Silicon Savannah") & UN hub' },
];

let geoState = { mod: 'solar', region: 'All', query: '' };

function _geoPool() {
  const pool = [];
  SOLAR_SYSTEM_ITEMS.filter(x => x.order >= 1 && x.order <= 8).forEach(p => {
    pool.push({ tag: '🪐 Solar System', lvl: 1, q: `Which planet is #${p.order} from the Sun?`, answer: p.name, choices: ['Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'].filter(n => n !== p.name).sort(() => Math.random()-0.5).slice(0,3).concat([p.name]).sort(()=>Math.random()-0.5), explain: `${p.name} is planet #${p.order} from the Sun (${p.dist}). ${p.fact}` });
  });
  pool.push(
    { tag: '🪐 Solar System', lvl: 1, q: 'Which planet is the largest in our Solar System?', answer: 'Jupiter', choices: ['Saturn','Jupiter','Earth','Neptune'], explain: 'Jupiter is the largest planet — over 1,300 Earths could fit inside it!' },
    { tag: '🪐 Solar System', lvl: 1, q: 'Which planet is hottest because of its thick greenhouse atmosphere?', answer: 'Venus', choices: ['Mercury','Venus','Mars','Jupiter'], explain: 'Even though Mercury is closer to the Sun, Venus traps heat at ~465°C!' },
    { tag: '🌌 Universe', lvl: 2, q: 'What is the name of our home galaxy?', answer: 'Milky Way', choices: ['Andromeda','Milky Way','Orion','Polaris'], explain: 'The Milky Way is a barred spiral galaxy holding 100–400 billion stars.' },
    { tag: '🌌 Universe', lvl: 3, q: 'What does one light-year measure?', answer: 'Distance', choices: ['Time','Distance','Brightness','Temperature'], explain: 'One light-year is the distance light travels in one year (~9.46 trillion km).' },
    { tag: '🌍 Planet Earth', lvl: 1, q: 'How many continents are on Planet Earth?', answer: '7', choices: ['5','6','7','8'], explain: 'Asia, Africa, North America, South America, Antarctica, Europe, and Australia/Oceania.' },
    { tag: '🌍 Planet Earth', lvl: 1, q: 'Which ocean is the largest and deepest on Earth?', answer: 'Pacific Ocean', choices: ['Atlantic Ocean','Pacific Ocean','Indian Ocean','Arctic Ocean'], explain: 'The Pacific covers nearly a third of Earth and contains the Mariana Trench.' },
    { tag: '🌍 Planet Earth', lvl: 2, q: 'Which layer of Earth creates our planet’s magnetic field?', answer: 'Liquid outer core', choices: ['Crust','Mantle','Liquid outer core','Stratosphere'], explain: 'Churning liquid iron and nickel in the outer core generate Earth’s protective magnetic field.' },
    { tag: '🌍 Planet Earth', lvl: 2, q: 'What causes the four seasons on Earth?', answer: 'Earth’s 23.5° axial tilt', choices: ['Distance from the Sun','Earth’s 23.5° axial tilt','Moon phases','Ocean tides'], explain: 'As Earth orbits the Sun tilted at 23.5°, each hemisphere leans toward or away from sunlight.' },
    { tag: '🌍 Planet Earth', lvl: 3, q: 'Which imaginary line sits at 0° Longitude?', answer: 'Prime Meridian', choices: ['Equator','Prime Meridian','Tropic of Cancer','International Date Line'], explain: 'The Prime Meridian runs north–south through Greenwich, London at 0° longitude.' },
    { tag: '🏙️ Economic Cities', lvl: 2, q: 'Which city is Nigeria’s biggest economic hub (distinct from its capital, Abuja)?', answer: 'Lagos', choices: ['Abuja','Lagos','Nairobi','Accra'], explain: 'Abuja is Nigeria’s capital, while Lagos is its powerhouse port, finance, and tech hub.' },
    { tag: '🏙️ Economic Cities', lvl: 2, q: 'Which city is Germany’s main banking center and home to the European Central Bank?', answer: 'Frankfurt', choices: ['Berlin','Munich','Frankfurt','Hamburg'], explain: 'Berlin is Germany’s capital, while Frankfurt is the Eurozone’s financial center.' },
    { tag: '🏙️ Economic Cities', lvl: 3, q: 'Which Asian city-state is one of the world’s top shipping ports and financial hubs?', answer: 'Singapore', choices: ['Bangkok','Hanoi','Singapore','Manila'], explain: 'Singapore sits along a vital maritime strait linking Europe, the Middle East, India, and East Asia.' }
  );
  WORLD_COUNTRIES.slice(0, 40).forEach(c => {
    const others = WORLD_COUNTRIES.filter(x => x.country !== c.country).sort(() => Math.random()-0.5).slice(0, 3).map(x => x.capital.split(' (')[0]);
    const cap = c.capital.split(' (')[0];
    pool.push({ tag: `🗺️ ${c.region} Capitals`, lvl: c.region === 'Europe' || c.country === 'United States' || c.country === 'Japan' || c.country === 'France' ? 1 : 2, q: `What is the capital city of ${c.country}?`, answer: cap, choices: [cap, ...others].sort(() => Math.random()-0.5), explain: `${cap} is the capital of ${c.country}. Economic hub: ${c.ecoCity}. Landmark: ${c.landmark}.` });
  });
  return pool;
}

function makeGeoQuestion(mod = 'mixed', lvl = null) {
  let pool = _geoPool();
  if (mod === 'solar') pool = pool.filter(q => q.tag.includes('Solar'));
  else if (mod === 'universe') pool = pool.filter(q => q.tag.includes('Universe'));
  else if (mod === 'earth') pool = pool.filter(q => q.tag.includes('Earth'));
  else if (mod === 'countries') pool = pool.filter(q => q.tag.includes('Capitals'));
  else if (mod === 'economic') pool = pool.filter(q => q.tag.includes('Economic'));
  if (lvl && pool.some(q => q.lvl <= lvl)) pool = pool.filter(q => q.lvl <= lvl);
  const pick = pool[Math.floor(Math.random() * pool.length)] || _geoPool()[0];
  return {
    html: `<div class="q-tag">${esc(pick.tag)}</div><div class="q-text">${esc(pick.q)}</div>`,
    choices: pick.choices,
    answer: pick.answer,
    explain: pick.explain,
    speak: pick.q
  };
}

function geographyTopics() {
  const curLvl = activeLevel || (kid() ? defaultLevel(kid().age) : 2);
  return `${topbar('🗺️ Geography Explorer', 'home')}
    ${typeof License !== 'undefined' ? License.statusBannerHtml() : ''}
    ${guideBanner('geography', 'geographyTopics')}
    ${gradeFilterBar(false)}
    ${levelSelectorBar()}
    <button class="guide-banner bank-banner" data-act="openBank" data-arg="geography">
      <span>📚</span>
      <span><b>1,200 Lessons + 1,200 Quizzes per Level!</b> Open Geography Library (Easy / Medium / Difficult → 7,200 items) →</span>
    </button>
    <div class="card" style="text-align:center;margin-bottom:14px;background:linear-gradient(135deg,#e0f2fe,#ede9fe)">
      <p style="margin:0 0 8px"><b>From outer space to your city!</b> Explore the Universe, the Solar System, Planet Earth, 62 Countries &amp; Capitals, and 20 Global Economic Cities.</p>
      <div class="row">
        <button class="btn primary" data-act="startGeoQuiz" data-arg="mixed">🎯 Mixed Geography Quiz (${levelName(curLvl)})</button>
      </div>
    </div>
    <h2 class="sec-title">🧭 Explore Geography Topics</h2>
    <div class="grid">${GEO_MODULES.filter(matchesGrade).map(m => `
      <button class="topic" data-act="openGeo" data-arg="${m.id}">
        <span class="big">${m.icon}</span>${esc(m.name)}
        <small>${esc(m.desc)}</small>${gBadge(m)}
      </button>`).join('')}
    </div>`;
}

function geoModuleView() {
  const mod = GEO_MODULES.find(m => m.id === geoState.mod) || GEO_MODULES[0];
  let body = '';
  if (mod.id === 'solar') {
    body = `<p class="caption" style="margin:0 0 10px">💡 <b>Classroom Mode:</b> Click any planet or Solar System card to flip it open for full scientific measurements, comparisons, real-world effects, and discussion questions!</p>
      <div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:6px;margin-bottom:12px">
        ${['The Sun','Mercury','Venus','Earth','Mars','Jupiter','Saturn','Uranus','Neptune'].map(nm => `<button type="button" class="gf-btn" data-act="openPlanet360" data-arg="${nm}">🌐 ${nm} 360°</button>`).join('')}
      </div>
      <div class="fcard-grid">${SOLAR_SYSTEM_ITEMS.map((p, idx) => renderFlipCard({
        id: `fc-solar-${idx}`, icon: p.icon, badge: p.type, title: p.name, accent: p.color,
        hook: `${p.dist} · ${p.size} · Orbit: ${p.year}`,
        explanation: `${p.name} is classified as a ${p.type}. It orbits at ${p.dist}, measures ${p.size}, completes one orbit in ${p.year}, and has ${p.moons}. ${p.fact}`,
        whyItMatters: `Comparing ${p.name} against Earth (150 million km, 12,742 km wide, 365.25-day orbit) teaches students scale, gravity, temperature zones, and why Earth uniquely sustains liquid water and life.`,
        tableHtml: `${PLANET_360_STYLE && PLANET_360_STYLE[p.name] ? `<div style="margin-bottom:8px"><button type="button" class="btn primary" data-act="openPlanet360" data-arg="${esc(p.name)}">🌐 Open 360° Interactive View &amp; Zoom</button></div>` : ''}<table class="fc-table"><thead><tr><th>Property</th><th>Value</th></tr></thead><tbody><tr><td>Classification</td><td>${esc(p.type)}</td></tr><tr><td>Distance from Sun</td><td>${esc(p.dist)}</td></tr><tr><td>Diameter / Tilt</td><td>${esc(p.size)}</td></tr><tr><td>Moons</td><td>${esc(p.moons)}</td></tr><tr><td>Orbital Period</td><td>${esc(p.year)}</td></tr></tbody></table>`,
        examples: [
          `Position in system: Order #${p.order} (${p.order === 0 ? 'center star' : p.order <= 8 ? 'major planet' : 'belt / system concept'}).`,
          `Classroom scale activity: compare ${p.name}'s size (${p.size}) to Earth (12,742 km).`,
          `Observation link: ${p.fact}`
        ],
        discussionPrompt: `How would daily life, temperature, and year length change if humans lived on ${p.name} instead of Earth?`
      })).join('')}</div>`;
  } else if (mod.id === 'universe') {
    body = `<p class="caption" style="margin:0 0 10px">💡 Click any Universe card to flip open full cosmic explanations, examples, and classroom prompts!</p>
      <div class="fcard-grid">${UNIVERSE_LESSONS.map((l, idx) => renderFlipCard({
        id: `fc-univ-${idx}`, icon: l.icon, badge: l.grade === '3–6' ? 'Grades 3–6+' : 'Grades 1–6', title: l.title, accent: '#4f46e5',
        hook: l.body.slice(0, 95) + '…',
        explanation: l.body,
        whyItMatters: `Understanding ${l.title} helps learners connect physics, light, gravity, and astronomy — and see how humanity uses telescopes and math to measure things trillions of kilometers away.`,
        examples: [
          `Key discovery: ${l.fact}`,
          `Real-world tool: Space observatories (Hubble, James Webb) collect light to test predictions about ${l.title}.`,
          `Everyday connection: Sunlight takes ~8 minutes to reach Earth, meaning we always see the Sun as it looked 8 minutes ago!`
        ],
        discussionPrompt: `Why do scientists put telescopes in space rather than only on Earth's surface when studying ${l.title}?`
      })).join('')}</div>`;
  } else if (mod.id === 'earth') {
    body = `<p class="caption" style="margin:0 0 10px">💡 Click any Planet Earth card to flip open full geological, climate &amp; geographic details!</p>
      <div class="fcard-grid">${EARTH_LESSONS.map((l, idx) => renderFlipCard({
        id: `fc-earth-${idx}`, icon: l.icon, badge: l.grade === '3–6' ? 'Grades 3–6+' : 'Grades 1–6', title: l.title, accent: '#0284c7',
        hook: l.body.slice(0, 95) + '…',
        explanation: l.body,
        whyItMatters: `Earth's systems directly shape where cities are built, how weather develops, where crops grow, how freshwater circulates, and how communities prepare for storms, droughts, and earthquakes.`,
        examples: [
          `Key scientific fact: ${l.fact}`,
          `Map activity: locate two places on a globe or atlas where "${l.title}" strongly shapes daily life.`,
          `Conservation link: understanding "${l.title}" helps families protect clean water, soil, air, and biodiversity.`
        ],
        discussionPrompt: `Give one example of how "${l.title}" affects your own town, weather, or school week.`
      })).join('')}</div>`;
  } else if (mod.id === 'countries') {
    const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
    const q = (geoState.query || '').trim().toLowerCase();
    const list = WORLD_COUNTRIES.filter(c => (geoState.region === 'All' || c.region === geoState.region) && (!q || (c.country + ' ' + c.capital + ' ' + c.ecoCity + ' ' + c.landmark).toLowerCase().includes(q)));
    body = `<div class="card" style="margin-bottom:12px">
      <div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:6px;margin-bottom:8px">
        ${regions.map(r => `<button class="gf-btn ${geoState.region === r ? 'active' : ''}" data-act="geoRegion" data-arg="${r}">${r}</button>`).join('')}
      </div>
      <input id="geo-search" class="type-inp" style="max-width:100%" placeholder="Search country, capital, economic city, or landmark..." value="${esc(geoState.query)}" />
      <p class="caption" style="margin:6px 0 0">Showing <b>${list.length}</b> of ${WORLD_COUNTRIES.length} featured countries. Click any card to flip open details!</p>
    </div>
    <div class="fcard-grid">${list.map((c, idx) => renderFlipCard({
      id: `fc-ctry-${idx}`, icon: '🏳️', badge: c.region, title: c.country, accent: '#0d9488',
      hook: `Capital: ${c.capital} · Economic Hub: ${c.ecoCity}`,
      explanation: `${c.country} is a sovereign nation in ${c.region}. Its political capital (seat of government and national laws) is ${c.capital}, while its major economic and commercial hub is ${c.ecoCity}.`,
      whyItMatters: `Distinguishing between a country's political capital and its main economic city helps students understand global trade, government, migration, and international news.`,
      tableHtml: `<div style="margin-bottom:8px"><button type="button" class="btn primary" data-act="openCountryMap" data-arg="${esc(c.country)}">🗺️ Open Interactive Country Map &amp; Zoom</button></div><table class="fc-table"><tbody><tr><th>Region</th><td>${esc(c.region)}</td></tr><tr><th>Capital City</th><td>${esc(c.capital)}</td></tr><tr><th>Economic Hub</th><td>${esc(c.ecoCity)}</td></tr><tr><th>Famous Landmark</th><td>${esc(c.landmark)}</td></tr></tbody></table>`,
      examples: [
        `Map challenge: find ${c.country} in ${c.region} and trace the route from ${c.capital.split(' (')[0]} to ${c.ecoCity.split(' / ')[0]}.`,
        `Heritage & tourism highlight: ${c.landmark}.`,
        `Compare: is the capital (${c.capital.split(' (')[0]}) the same city as the economic hub (${c.ecoCity.split(' / ')[0]})?`
      ],
      discussionPrompt: `Why do some countries keep their government capital in one city and their largest business/port hub in another?`
    })).join('')}</div>`;
  } else if (mod.id === 'economic') {
    body = `<p class="caption" style="margin:0 0 10px">💡 Click any global economic city to flip open full economic roles, trade connections &amp; classroom examples!</p>
      <div class="fcard-grid">${ECONOMIC_CITIES.map((c, idx) => renderFlipCard({
        id: `fc-eco-${idx}`, icon: '🏙️', badge: c.region, title: `${c.city} (${c.country})`, accent: '#0369a1',
        hook: c.role,
        explanation: `${c.city}, located in ${c.country} (${c.region}), is one of the world's most influential economic centers. Its core strengths include: ${c.role}.`,
        whyItMatters: `Global economic hubs connect ports, airports, stock exchanges, universities, and technology companies — shaping everyday prices, jobs, apps, and international shipping.`,
        examples: [
          `Primary industries: ${c.role}.`,
          `Supply-chain example: goods, software, or financial transactions often route through regional gateways like ${c.city}.`,
          `Geography link: strong rivers, deep harbors, or central flight corridors helped ${c.city} grow into a major world hub.`
        ],
        discussionPrompt: `What geographic advantage (coastline, central location, talent, or resources) helped ${c.city} become a global hub?`
      })).join('')}</div>`;
  }

  return `${topbar(`${mod.icon} ${mod.name}`, 'geographyTopics')}
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px">
      <span class="caption">${esc(mod.desc)}</span>
      <button class="btn primary" data-act="startGeoQuiz" data-arg="${mod.id}">🎯 Quiz This Topic</button>
    </div>
    ${body}`;
}

function bindGeoSearch() {
  const inp = document.getElementById('geo-search');
  if (!inp) return;
  inp.oninput = () => {
    geoState.query = inp.value;
    const val = inp.value;
    render();
    const next = document.getElementById('geo-search');
    if (next) { next.focus(); try { next.setSelectionRange(val.length, val.length); } catch { } }
  };
}
